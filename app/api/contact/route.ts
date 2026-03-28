import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(request: NextRequest) {
  try {
    const { name, email, phone, message } = await request.json();

    // Validation des champs
    if (!name || !email || !phone || !message) {
      return NextResponse.json(
        { error: 'Tous les champs sont requis' },
        { status: 400 }
      );
    }

    // Validation de l'email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Email invalide' },
        { status: 400 }
      );
    }

    // Configuration du transporteur email
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    // Email pour l'admin (JOJO CERAMIQUE)
    const mailToAdmin = {
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_USER, // Envoyer à l'admin
      subject: `📬 Nouvelle demande de devis - ${name}`,
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>Nouvelle demande de contact</title>
          <style>
            body {
              font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
              line-height: 1.6;
              color: #333;
              margin: 0;
              padding: 0;
            }
            .container {
              max-width: 600px;
              margin: 20px auto;
              padding: 20px;
              background: #f9f9f9;
              border-radius: 10px;
              box-shadow: 0 2px 10px rgba(0,0,0,0.1);
            }
            .header {
              background: linear-gradient(135deg, #1E3A8A, #000000);
              color: white;
              padding: 20px;
              border-radius: 10px 10px 0 0;
              text-align: center;
            }
            .content {
              background: white;
              padding: 30px;
              border-radius: 0 0 10px 10px;
            }
            .info-card {
              background: #f0f9ff;
              border-left: 4px solid #1E3A8A;
              padding: 15px;
              margin: 20px 0;
              border-radius: 5px;
            }
            .message-box {
              background: #f8fafc;
              padding: 20px;
              border-radius: 8px;
              margin: 20px 0;
              border: 1px solid #e2e8f0;
            }
            .footer {
              text-align: center;
              margin-top: 20px;
              padding-top: 20px;
              border-top: 1px solid #e2e8f0;
              font-size: 12px;
              color: #64748b;
            }
            .badge {
              display: inline-block;
              background: #1E3A8A;
              color: white;
              padding: 4px 12px;
              border-radius: 20px;
              font-size: 12px;
              font-weight: bold;
            }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>📬 Nouvelle demande de contact</h1>
              <p>JOJO CERAMIQUE - Carreaux Italiens Premium</p>
            </div>
            <div class="content">
              <div class="info-card">
                <p><strong>👤 Nom:</strong> ${name}</p>
                <p><strong>📧 Email:</strong> <a href="mailto:${email}">${email}</a></p>
                <p><strong>📞 Téléphone:</strong> ${phone}</p>
                <p><strong>🕐 Date:</strong> ${new Date().toLocaleString('fr-FR', { timeZone: 'Africa/Douala' })}</p>
              </div>
              
              <h3>💬 Message:</h3>
              <div class="message-box">
                <p style="white-space: pre-wrap;">${message.replace(/\n/g, '<br>')}</p>
              </div>
              
              <div class="footer">
                <p>Ce message a été envoyé depuis le site web de JOJO CERAMIQUE.</p>
                <p>Répondez directement à cet email pour contacter ${name}.</p>
              </div>
            </div>
          </div>
        </body>
        </html>
      `,
    };

    // Email de confirmation pour le client
    const mailToClient = {
      from: process.env.EMAIL_USER,
      to: email,
      subject: `Confirmation de votre demande - JOJO CERAMIQUE`,
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>Confirmation de votre demande</title>
          <style>
            body {
              font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
              line-height: 1.6;
              color: #333;
              margin: 0;
              padding: 0;
            }
            .container {
              max-width: 600px;
              margin: 20px auto;
              padding: 20px;
              background: #f9f9f9;
              border-radius: 10px;
              box-shadow: 0 2px 10px rgba(0,0,0,0.1);
            }
            .header {
              background: linear-gradient(135deg, #1E3A8A, #000000);
              color: white;
              padding: 20px;
              border-radius: 10px 10px 0 0;
              text-align: center;
            }
            .content {
              background: white;
              padding: 30px;
              border-radius: 0 0 10px 10px;
            }
            .message-preview {
              background: #f0fdf4;
              padding: 15px;
              border-radius: 8px;
              margin: 20px 0;
              border-left: 4px solid #10b981;
            }
            .contact-info {
              background: #f8fafc;
              padding: 15px;
              border-radius: 8px;
              margin: 20px 0;
              text-align: center;
            }
            .footer {
              text-align: center;
              margin-top: 20px;
              padding-top: 20px;
              border-top: 1px solid #e2e8f0;
              font-size: 12px;
              color: #64748b;
            }
            .signature {
              margin-top: 30px;
              padding: 15px;
              background: #f8fafc;
              border-radius: 8px;
              text-align: center;
            }
            .btn {
              display: inline-block;
              background: #1E3A8A;
              color: white;
              padding: 10px 20px;
              text-decoration: none;
              border-radius: 5px;
              margin-top: 10px;
            }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>✨ Merci pour votre confiance !</h1>
              <p>JOJO CERAMIQUE - L'Excellence Italienne à Yaoundé</p>
            </div>
            <div class="content">
              <p>Bonjour <strong>${name}</strong>,</p>
              
              <p>Nous vous remercions pour votre message. Notre équipe a bien reçu votre demande et nous vous répondrons dans les plus brefs délais (généralement sous 24h).</p>
              
              <div class="message-preview">
                <p><strong>📝 Récapitulatif de votre demande :</strong></p>
                <p><strong>📞 Téléphone :</strong> ${phone}</p>
                <p><strong>💬 Message :</strong></p>
                <p style="white-space: pre-wrap; font-style: italic;">"${message.substring(0, 200)}${message.length > 200 ? '...' : ''}"</p>
              </div>
              
              <p>En attendant notre réponse, vous pouvez déjà :</p>
              <ul>
                <li>🌟 Découvrir nos collections sur notre site web</li>
                <li>📱 Nous contacter directement au <strong>+237 6 55 10 48 74</strong></li>
                <li>🏢 Visiter notre showroom à Yaoundé (sur rendez-vous)</li>
              </ul>
              
              <div class="contact-info">
                <p><strong>📞 Besoin d'une réponse immédiate ?</strong></p>
                <p>Appelez-nous directement : <strong>+237 6 55 10 48 74</strong></p>
              </div>
              
              <div class="signature">
                <p><strong>Cordialement,</strong></p>
                <p><strong>L'équipe JOJO CERAMIQUE</strong><br>
                Carreaux Italiens Premium - Yaoundé, Cameroun<br>
                📧 josephelouga1@gmail.com<br>
                📞 +237 6 55 10 48 74</p>
              </div>
              
              <div class="footer">
                <p>Ceci est un email automatique, merci de ne pas y répondre directement.</p>
                <p>© ${new Date().getFullYear()} JOJO CERAMIQUE - Tous droits réservés</p>
              </div>
            </div>
          </div>
        </body>
        </html>
      `,
    };

    // Envoi des emails
    await transporter.sendMail(mailToAdmin);
    await transporter.sendMail(mailToClient);

    return NextResponse.json(
      { success: true, message: 'Message envoyé avec succès' },
      { status: 200 }
    );
  } catch (error) {
    console.error('Erreur lors de l\'envoi du message:', error);
    return NextResponse.json(
      { error: 'Erreur lors de l\'envoi du message. Veuillez réessayer plus tard.' },
      { status: 500 }
    );
  }
}