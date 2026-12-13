use actix_web::{ web, Error, HttpRequest, HttpResponse };
use chrono::Utc;
use serde::Deserialize;
use uuid::Uuid;
use crate::Integrations::Smtp;
use crate::utils::response::Response;
use crate::BuiltIns::mongo::MongoDB;
use crate::BuiltIns::redis::RedisCache;
use crate::Model::Contact;

/// The site's contact form. Subject is optional (the form on the home page has
/// none); `website` is a honeypot — a field hidden from people, so only a bot
/// filling in every input sends it.
#[derive(Deserialize)]
pub struct ContactForm {
    pub name: String,
    pub email: String,
    #[serde(default)]
    pub subject: Option<String>,
    pub message: String,
    #[serde(default)]
    pub website: Option<String>,
}

const MAX_NAME: usize = 100;
const MAX_EMAIL: usize = 254;
const MAX_SUBJECT: usize = 150;
const MIN_MESSAGE: usize = 10;
const MAX_MESSAGE: usize = 5000;

// Per client IP: this many messages per window. Generous for a person, a wall
// for a script. If Redis is down the limit is skipped, not the message.
const RATE_LIMIT: i64 = 5;
const RATE_WINDOW_SECS: i64 = 60 * 60;

fn ok() -> HttpResponse {
    HttpResponse::Ok().json(Response { message: "Message sent".to_string() })
}

pub async fn task(req: HttpRequest, body: web::Json<ContactForm>) -> Result<HttpResponse, Error> {
    // A bot filled the hidden field. Answer as if it worked so it learns
    // nothing, and store and send nothing.
    if body.website.as_deref().is_some_and(|w| !w.trim().is_empty()) {
        return Ok(ok());
    }

    let name = body.name.trim();
    let email = body.email.trim();
    let message = body.message.trim();
    let subject = body
        .subject
        .as_deref()
        .map(str::trim)
        .filter(|s| !s.is_empty())
        .map(str::to_string)
        .unwrap_or_else(|| format!("Project enquiry from {name}"));

    if name.is_empty() || name.chars().count() > MAX_NAME {
        return Ok(Response::bad_request("Please enter your name"));
    }
    if email.len() > MAX_EMAIL || email.parse::<lettre::Address>().is_err() {
        return Ok(Response::bad_request("Please enter a valid email"));
    }
    if subject.chars().count() > MAX_SUBJECT {
        return Ok(Response::bad_request("Subject is too long"));
    }
    let len = message.chars().count();
    if len < MIN_MESSAGE {
        return Ok(Response::bad_request("Tell me a little more (10+ characters)"));
    }
    if len > MAX_MESSAGE {
        return Ok(Response::bad_request("Message is too long (5000 characters max)"));
    }

    // Behind nginx the socket is the proxy, so this reads X-Forwarded-For /
    // Forwarded first. A client could spoof that header to dodge the limit,
    // which is acceptable for a soft limit like this one.
    let ip = req
        .connection_info()
        .realip_remote_addr()
        .unwrap_or("unknown")
        .to_string();
    if let Ok(count) = RedisCache.hit(&format!("contact:rate:{ip}"), RATE_WINDOW_SECS).await {
        if count > RATE_LIMIT {
            return Ok(HttpResponse::TooManyRequests().json(Response {
                message: "Too many messages — please try again later, or email me directly".to_string(),
            }));
        }
    }

    // Kept before sending, so a message survives a failed send.
    let data = Contact::ContactEmail {
        uuid: Uuid::new_v4().to_string(),
        name: name.to_string(),
        email: email.to_string(),
        subject: subject.clone(),
        message: message.to_string(),
        created_at: Utc::now().timestamp_millis(),
    };
    let collection = MongoDB.connect().collection::<Contact::ContactEmail>("contact_email");
    if let Err(error) = collection.insert_one(data).await {
        log::error!("contact: storing message failed: {:?}", error);
        return Ok(Response::internal_server_error("Could not send your message — please email me directly"));
    }

    let mail = match Smtp::contact_message_template(name, email, &subject, message) {
        Ok(mail) => mail,
        Err(error) => {
            log::error!("contact: building email failed: {}", error);
            return Ok(Response::internal_server_error("Could not send your message — please email me directly"));
        }
    };

    // lettre's SMTP transport blocks; run it off the async workers so a slow
    // Gmail handshake doesn't stall other requests.
    match web::block(move || Smtp::send_email(mail)).await {
        Ok(Ok(())) => Ok(ok()),
        Ok(Err(error)) => {
            log::error!("contact: sending email failed: {}", error);
            Ok(Response::internal_server_error("Could not send your message — please email me directly"))
        }
        Err(error) => {
            log::error!("contact: send task failed: {:?}", error);
            Ok(Response::internal_server_error("Could not send your message — please email me directly"))
        }
    }
}
