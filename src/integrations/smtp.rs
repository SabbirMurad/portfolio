use std::env;
use lettre::{Message, SmtpTransport, Transport};
use lettre::message::{header, MultiPart, SinglePart};
use lettre::transport::smtp::authentication::Credentials;

const CODE_BG_COL: &str = "#9A79F5";
const PROJECT_NAME: &str = "Your Project Name Here";
const CODE_EXPIRE_TIME_IN_MINUTE: &str = "10";
const SUPPORT_URL: &str = "https://example.com/support";

pub fn sign_up_verification_code_template(email: &str, code: &str) -> Message {
    let smtp_email = env::var("SMTP_EMAIL")
    .expect("SMTP_EMAIL must be set on .env file");

    let smtp_project_name = env::var("SMTP_PROJECT_NAME")
    .expect("SMTP_PROJECT_NAME must be set on .env file");

    let from = format!("{} <{}>", smtp_project_name, smtp_email);

    Message::builder()
    .from(from.parse().unwrap())
    .to(email.parse().unwrap())
    .subject("Verify your email")
    .multipart(
    MultiPart::alternative() // Email can contain plain text and HTML parts
        .singlepart(
            SinglePart::plain(format!("Your email client does not support HTML. Use the following code: {}", code)),
        )
        .singlepart(
            SinglePart::builder()
            .header(header::ContentType::TEXT_HTML)
            .body(format!(r#"
                <html>
                <head>
                    <style>
                        body {{ font-family: Arial, sans-serif; background-color: #f4f4f4; }}
                        .container {{ width: calc(100% - 40px); padding: 48px 20px; background-color: white; border-radius: 10px; text-align: center; color: #000000;}}
                        .code {{ font-size: 24px; color: #fff; font-weight: bold; background-color: {CODE_BG_COL};  padding: 12px 24px; border-radius: 5px; width: 132px; margin: 24px auto; }}
                        .footer {{ color: #888; margin-top: 20px; }}
                        h1 {{ font-size: 24px; margin-bottom: 20px; }}
                        p {{ font-size: 14px; line-height: 19px;}}
                        .footer p {{ font-size: 12px; }}
                    </style>
                </head>
                <body>
                    <div class="container">
                        <h1>Welcome!</h1>
                        <p>Thank you for signing up to <strong>{PROJECT_NAME}</strong>.</p>
                        <p>To verify your email, use the following verification code. Please don't share this code with anyone</p>
                        <p class="code">{code}</p>
                        <p>This code is valid for the next {CODE_EXPIRE_TIME_IN_MINUTE} minutes. If you did not request this, please ignore this email.</p>
                        <p>Thank you, The {PROJECT_NAME} Team</p>

                        <div class="footer">
                          <p>If you have any questions, feel free to contact our support team.</p>
                          <p>{SUPPORT_URL}</p>
                        </div>
                    </div>
                </body>
                </html>
            "#))
        )
    )
    .unwrap()
}

pub fn sign_in_verification_code_template(email: &str, code: &str) -> Message {
    let smtp_email = env::var("SMTP_EMAIL")
    .expect("SMTP_EMAIL must be set on .env file");

    let smtp_project_name = env::var("SMTP_PROJECT_NAME")
    .expect("SMTP_PROJECT_NAME must be set on .env file");

    let from = format!("{} <{}>", smtp_project_name, smtp_email);

    Message::builder()
    .from(from.parse().unwrap())
    .to(email.parse().unwrap())
    .subject("Verify your email")
    .multipart(
    MultiPart::alternative() // Email can contain plain text and HTML parts
        .singlepart(
            SinglePart::plain(format!("Your email client does not support HTML. Use the following code: {}", code)),
        )
        .singlepart(
            SinglePart::builder()
            .header(header::ContentType::TEXT_HTML)
            .body(format!(r#"
                <html>
                <head>
                    <style>
                        body {{ font-family: Arial, sans-serif; background-color: #f4f4f4; }}
                        .container {{ width: calc(100% - 40px); padding: 48px 20px; background-color: white; border-radius: 10px; text-align: center; color: #000000;}}
                        .code {{ font-size: 24px; color: #fff; font-weight: bold; background-color: {CODE_BG_COL};  padding: 12px 24px; border-radius: 5px; width: 132px; margin: 24px auto; }}
                        .footer {{ color: #888; margin-top: 20px; }}
                        h1 {{ font-size: 24px; margin-bottom: 20px; }}
                        p {{ font-size: 14px; line-height: 19px;}}
                        .footer p {{ font-size: 12px; }}
                    </style>
                </head>
                <body>
                    <div class="container">
                        <h1>Verification Code</h1>
                        <p>This is to verify that it's really you who are trying to sign in to your <strong>{PROJECT_NAME}</strong> account.</p>
                        <p>To verify, use the following verification code. Please don't share this code with anyone</p>
                        <p class="code">{code}</p>
                        <p>This code is valid for the next {CODE_EXPIRE_TIME_IN_MINUTE} minutes. If you did not request this, please be update your password or check who has access to your password.</p>
                        <p>Thank you, The {PROJECT_NAME} Team</p>
                        <div class="footer">
                          <p>If you have any questions, feel free to contact our support team.</p>
                          <p>{SUPPORT_URL}</p>
                        </div>
                    </div>
                </body>
                </html>
            "#))
        )
    )
    .unwrap()
}

pub fn password_reset_verification_code_template(email: &str, code: &str) -> Message {
    let smtp_email = env::var("SMTP_EMAIL")
    .expect("SMTP_EMAIL must be set on .env file");

    let smtp_project_name = env::var("SMTP_PROJECT_NAME")
    .expect("SMTP_PROJECT_NAME must be set on .env file");

    let from = format!("{} <{}>", smtp_project_name, smtp_email);

    Message::builder()
    .from(from.parse().unwrap())
    .to(email.parse().unwrap())
    .subject("Verify your email")
    .multipart(
    MultiPart::alternative() // Email can contain plain text and HTML parts
        .singlepart(
            SinglePart::plain(format!("Your email client does not support HTML. Use the following code: {}", code)),
        )
        .singlepart(
            SinglePart::builder()
            .header(header::ContentType::TEXT_HTML)
            .body(format!(r#"
                <html>
                <head>
                    <style>
                        body {{ font-family: Arial, sans-serif; background-color: #f4f4f4; }}
                        .container {{ width: calc(100% - 40px); padding: 48px 20px; background-color: white; border-radius: 10px; text-align: center; color: #000000;}}
                        .code {{ font-size: 24px; color: #fff; font-weight: bold; background-color: {CODE_BG_COL};  padding: 12px 24px; border-radius: 5px; width: 132px; margin: 24px auto; }}
                        .footer {{ color: #888; margin-top: 20px; }}
                        h1 {{ font-size: 24px; margin-bottom: 20px; }}
                        p {{ font-size: 14px; line-height: 19px;}}
                        .footer p {{ font-size: 12px; }}
                    </style>
                </head>
                <body>
                    <div class="container">
                        <h1>Verification Code</h1>
                        <p>This is to verify that you are trying to reset the password of your <strong>{PROJECT_NAME}</strong> account.</p>
                        <p>To verify, use the following verification code. Please don't share this code with anyone</p>
                        <p class="code">{code}</p>
                        <p>This code is valid for the next {CODE_EXPIRE_TIME_IN_MINUTE} minutes. If you did not request this, please check who has access to your devices or account.</p>
                        <p>Thank you, The {PROJECT_NAME} Team</p>
                        <div class="footer">
                          <p>If you have any questions, feel free to contact our support team.</p>
                          <p>{SUPPORT_URL}</p>
                        </div>
                    </div>
                </body>
                </html>
            "#))
        )
    )
    .unwrap()
}

/// Escapes text from a visitor before it goes into the HTML part, so a
/// message can't inject markup or links into the email.
fn html_escape(s: &str) -> String {
    let mut out = String::with_capacity(s.len());
    for c in s.chars() {
        match c {
            '&' => out.push_str("&amp;"),
            '<' => out.push_str("&lt;"),
            '>' => out.push_str("&gt;"),
            '"' => out.push_str("&quot;"),
            '\'' => out.push_str("&#39;"),
            _ => out.push(c),
        }
    }
    out
}

/// The site's contact form, delivered to my own inbox. Sent from and to
/// SMTP_EMAIL; Reply-To is the visitor, so answering it goes straight to them.
/// Everything the visitor typed is untrusted: the address is parsed (not
/// unwrapped), the display name has to survive header encoding, and every
/// field is escaped in the HTML part.
pub fn contact_message_template(
    name: &str,
    from_email: &str,
    subject: &str,
    message: &str,
) -> Result<Message, String> {
    let smtp_email = env::var("SMTP_EMAIL").map_err(|_| "SMTP_EMAIL is not set".to_string())?;
    let smtp_project_name = env::var("SMTP_PROJECT_NAME").unwrap_or_else(|_| "Portfolio".to_string());

    let own: lettre::Address = smtp_email
        .parse()
        .map_err(|e| format!("SMTP_EMAIL is not a valid address: {e}"))?;
    let visitor: lettre::Address = from_email
        .parse()
        .map_err(|_| "Invalid email".to_string())?;

    let (e_name, e_email, e_subject, e_message) = (
        html_escape(name),
        html_escape(from_email),
        html_escape(subject),
        html_escape(message),
    );

    Message::builder()
        .from(lettre::message::Mailbox::new(Some(smtp_project_name), own.clone()))
        .to(lettre::message::Mailbox::new(None, own))
        .reply_to(lettre::message::Mailbox::new(Some(name.to_string()), visitor))
        .subject(format!("[Contact] {}", subject))
        .multipart(
            MultiPart::alternative()
                .singlepart(SinglePart::plain(format!(
                    "From: {} <{}>\n\n{}",
                    name, from_email, message
                )))
                .singlepart(
                    SinglePart::builder()
                        .header(header::ContentType::TEXT_HTML)
                        .body(format!(
                            r#"<html><body style="font-family:Arial,sans-serif;background:#f4f4f4;padding:24px">
                            <div style="background:#fff;border-radius:8px;padding:32px;max-width:600px;margin:auto">
                                <h2 style="margin-top:0">New Contact Message</h2>
                                <p><strong>Name:</strong> {e_name}</p>
                                <p><strong>Email:</strong> {e_email}</p>
                                <p><strong>Subject:</strong> {e_subject}</p>
                                <hr style="border:none;border-top:1px solid #eee;margin:16px 0">
                                <p style="white-space:pre-wrap">{e_message}</p>
                            </div></body></html>"#
                        )),
                ),
        )
        .map_err(|e| e.to_string())
}

pub fn send_email(message: Message) -> Result<(),String>{
    // Missing settings are an error for this one send, not a panic that takes
    // the worker thread down with it.
    let smtp_email = env::var("SMTP_EMAIL")
        .map_err(|_| "SMTP_EMAIL is not set".to_string())?;

    let smtp_password = env::var("SMTP_PASSWORD")
        .map_err(|_| "SMTP_PASSWORD is not set".to_string())?;

    let credential = Credentials::new(
        smtp_email,
        smtp_password
    );

    let mailer = SmtpTransport::relay("smtp.gmail.com")
        .map_err(|e| e.to_string())?
        .credentials(credential)
        .build();

    match mailer.send(&message) {
        Ok(res) => {
            log::info!("{:?}", res);
            Ok(())
        },
        Err(err) => {
            log::error!("{:?}", err);
            Err(err.to_string())
        }
    }
}