package com.localproblems.os.service;

import com.localproblems.os.entity.Issue;
import com.localproblems.os.entity.User;
import jakarta.mail.MessagingException;
import jakarta.mail.internet.MimeMessage;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;

/**
 * Email notification service
 * Sends automated emails for important events
 */
@Service
public class EmailService {
    
    private static final Logger logger = LoggerFactory.getLogger(EmailService.class);
    
    @Autowired(required = false)
    private JavaMailSender mailSender;
    
    @Value("${app.mail.from:noreply@issuetracker.com}")
    private String fromEmail;
    
    @Value("${app.mail.enabled:false}")
    private boolean emailEnabled;
    
    /**
     * Send welcome email to new user
     */
    @Async
    public void sendWelcomeEmail(User user) {
        if (!emailEnabled || mailSender == null) {
            logger.info("Email service disabled or not configured");
            return;
        }
        
        try {
            String subject = "Welcome to Issue Tracker!";
            String body = buildWelcomeEmailBody(user);
            sendEmail(user.getEmail(), subject, body);
            logger.info("Welcome email sent to: {}", user.getEmail());
        } catch (Exception e) {
            logger.error("Failed to send welcome email", e);
        }
    }
    
    /**
     * Send issue created notification to officers
     */
    @Async
    public void sendIssueCreatedNotification(Issue issue, String officerEmail) {
        if (!emailEnabled || mailSender == null) return;
        
        try {
            String issueTitle = "Issue #" + issue.getId() + " - " + (issue.getCategory() != null ? issue.getCategory().getName() : "New Issue");
            String subject = "New Issue Reported: " + issueTitle;
            String body = buildIssueNotificationBody(issue);
            sendEmail(officerEmail, subject, body);
            logger.info("Issue notification sent to officer: {}", officerEmail);
        } catch (Exception e) {
            logger.error("Failed to send issue notification", e);
        }
    }
    
    /**
     * Send issue status update to reporter
     */
    @Async
    public void sendIssueStatusUpdate(Issue issue, String reporterEmail) {
        if (!emailEnabled || mailSender == null) return;
        
        try {
            String issueTitle = "Issue #" + issue.getId() + " - " + (issue.getCategory() != null ? issue.getCategory().getName() : "Issue");
            String subject = "Issue Status Updated: " + issueTitle;
            String body = buildStatusUpdateBody(issue);
            sendEmail(reporterEmail, subject, body);
            logger.info("Status update sent to: {}", reporterEmail);
        } catch (Exception e) {
            logger.error("Failed to send status update", e);
        }
    }
    
    /**
     * Send officer verification approved email
     */
    @Async
    public void sendVerificationApprovedEmail(String officerEmail, String officerName) {
        if (!emailEnabled || mailSender == null) return;
        
        try {
            String subject = "Verification Approved - Issue Tracker Access Granted";
            String body = buildVerificationApprovedBody(officerName);
            sendEmail(officerEmail, subject, body);
            logger.info("Verification approved email sent to: {}", officerEmail);
        } catch (Exception e) {
            logger.error("Failed to send verification email", e);
        }
    }
    
    /**
     * Send officer verification rejected email
     */
    @Async
    public void sendVerificationRejectedEmail(String officerEmail, String officerName, String reason) {
        if (!emailEnabled || mailSender == null) return;
        
        try {
            String subject = "Verification Not Approved - Issue Tracker";
            String body = buildVerificationRejectedBody(officerName, reason);
            sendEmail(officerEmail, subject, body);
            logger.info("Verification rejected email sent to: {}", officerEmail);
        } catch (Exception e) {
            logger.error("Failed to send rejection email", e);
        }
    }
    
    /**
     * Send password reset email
     */
    @Async
    public void sendPasswordResetEmail(String email, String resetToken) {
        if (!emailEnabled || mailSender == null) return;
        
        try {
            String subject = "Password Reset Request - Issue Tracker";
            String body = buildPasswordResetBody(resetToken);
            sendEmail(email, subject, body);
            logger.info("Password reset email sent to: {}", email);
        } catch (Exception e) {
            logger.error("Failed to send password reset email", e);
        }
    }
    
    /**
     * Send generic email
     */
    private void sendEmail(String to, String subject, String body) throws MessagingException {
        MimeMessage message = mailSender.createMimeMessage();
        MimeMessageHelper helper = new MimeMessageHelper(message, true, "UTF-8");
        
        helper.setFrom(fromEmail);
        helper.setTo(to);
        helper.setSubject(subject);
        helper.setText(body, true); // true = HTML
        
        mailSender.send(message);
    }
    
    /**
     * Build welcome email HTML
     */
    private String buildWelcomeEmailBody(User user) {
        return String.format("""
            <!DOCTYPE html>
            <html>
            <head>
                <style>
                    body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
                    .container { max-width: 600px; margin: 0 auto; padding: 20px; }
                    .header { background: #0F172A; color: white; padding: 20px; text-align: center; }
                    .content { padding: 20px; background: #f9f9f9; }
                    .button { display: inline-block; padding: 12px 24px; background: #2563EB; 
                             color: white; text-decoration: none; border-radius: 5px; margin: 20px 0; }
                    .footer { text-align: center; padding: 20px; color: #666; font-size: 12px; }
                </style>
            </head>
            <body>
                <div class="container">
                    <div class="header">
                        <h1>Welcome to Issue Tracker!</h1>
                    </div>
                    <div class="content">
                        <h2>Hi %s,</h2>
                        <p>Thank you for joining Issue Tracker, your platform for reporting and tracking civic issues in your community.</p>
                        <p><strong>Your account details:</strong></p>
                        <ul>
                            <li>Email: %s</li>
                            <li>Role: %s</li>
                            <li>Anonymous ID: %s</li>
                        </ul>
                        <p><strong>What you can do:</strong></p>
                        <ul>
                            <li>✅ Report issues in your area</li>
                            <li>✅ Track issue resolution progress</li>
                            <li>✅ Support issues reported by others</li>
                            <li>✅ Comment and engage with your community</li>
                        </ul>
                        <a href="https://issuetracker-jn0r.onrender.com" class="button">Get Started</a>
                        <p><strong>Privacy Note:</strong> Your identity is protected. Officers and other users will only see your anonymous ID: <code>%s</code></p>
                    </div>
                    <div class="footer">
                        <p>© 2026 Issue Tracker. All rights reserved.</p>
                        <p>This is an automated message. Please do not reply to this email.</p>
                    </div>
                </div>
            </body>
            </html>
            """, 
            user.getName(), 
            user.getEmail(), 
            user.getRole().name(),
            user.getAnonymousId(),
            user.getAnonymousId()
        );
    }
    
    /**
     * Build issue notification HTML
     */
    private String buildIssueNotificationBody(Issue issue) {
        return String.format("""
            <!DOCTYPE html>
            <html>
            <head>
                <style>
                    body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
                    .container { max-width: 600px; margin: 0 auto; padding: 20px; }
                    .header { background: #DC2626; color: white; padding: 20px; text-align: center; }
                    .content { padding: 20px; background: #f9f9f9; }
                    .issue-box { background: white; border-left: 4px solid #DC2626; padding: 15px; margin: 20px 0; }
                    .button { display: inline-block; padding: 12px 24px; background: #2563EB; 
                             color: white; text-decoration: none; border-radius: 5px; margin: 20px 0; }
                </style>
            </head>
            <body>
                <div class="container">
                    <div class="header">
                        <h1>🚨 New Issue Reported</h1>
                    </div>
                    <div class="content">
                        <div class="issue-box">
                            <h2>%s</h2>
                            <p><strong>Category:</strong> %s</p>
                            <p><strong>Priority:</strong> %s</p>
                            <p><strong>Location:</strong> %s</p>
                            <p><strong>Description:</strong></p>
                            <p>%s</p>
                        </div>
                        <a href="https://issuetracker-jn0r.onrender.com/issues/%d" class="button">View Issue</a>
                        <p><em>Please review and take necessary action.</em></p>
                    </div>
                </div>
            </body>
            </html>
            """,
            "Issue #" + issue.getId() + " - " + (issue.getCategory() != null ? issue.getCategory().getName() : "New Issue"),
            issue.getCategory() != null ? issue.getCategory().getName() : "Uncategorized",
            issue.getSeverity() != null ? issue.getSeverity().name() : "MEDIUM",
            issue.getAddress() != null ? issue.getAddress() : "Not specified",
            issue.getDescriptionSummary() != null ? issue.getDescriptionSummary() : "No description available",
            issue.getId()
        );
    }
    
    /**
     * Build status update HTML
     */
    private String buildStatusUpdateBody(Issue issue) {
        return String.format("""
            <!DOCTYPE html>
            <html>
            <body style="font-family: Arial, sans-serif;">
                <div style="max-width: 600px; margin: 0 auto; padding: 20px;">
                    <h2>Issue Status Updated</h2>
                    <p>Your reported issue has been updated:</p>
                    <div style="background: #f0f0f0; padding: 15px; border-radius: 5px;">
                        <h3>%s</h3>
                        <p><strong>New Status:</strong> <span style="color: #2563EB;">%s</span></p>
                    </div>
                    <p><a href="https://issuetracker-jn0r.onrender.com/issues/%d" 
                          style="display: inline-block; padding: 12px 24px; background: #2563EB; 
                                 color: white; text-decoration: none; border-radius: 5px; margin-top: 20px;">
                        View Details
                    </a></p>
                </div>
            </body>
            </html>
            """,
            "Issue #" + issue.getId() + " - " + (issue.getCategory() != null ? issue.getCategory().getName() : "Issue"),
            issue.getStatus() != null ? issue.getStatus().name() : "PENDING",
            issue.getId()
        );
    }
    
    /**
     * Build verification approved email
     */
    private String buildVerificationApprovedBody(String officerName) {
        return String.format("""
            <!DOCTYPE html>
            <html>
            <body style="font-family: Arial, sans-serif;">
                <div style="max-width: 600px; margin: 0 auto; padding: 20px;">
                    <div style="background: #10B981; color: white; padding: 20px; text-align: center; border-radius: 5px;">
                        <h1>✅ Verification Approved!</h1>
                    </div>
                    <div style="padding: 20px;">
                        <h2>Hi %s,</h2>
                        <p>Congratulations! Your officer verification has been approved.</p>
                        <p><strong>You now have access to:</strong></p>
                        <ul>
                            <li>✅ View all reported issues</li>
                            <li>✅ Update issue status</li>
                            <li>✅ Assign issues to departments</li>
                            <li>✅ Add comments and updates</li>
                        </ul>
                        <a href="https://issuetracker-jn0r.onrender.com/login" 
                           style="display: inline-block; padding: 12px 24px; background: #2563EB; 
                                  color: white; text-decoration: none; border-radius: 5px; margin-top: 20px;">
                            Login to Dashboard
                        </a>
                        <p style="margin-top: 30px; color: #666; font-size: 14px;">
                            <em>Remember: All citizen identities are anonymized to protect their privacy.</em>
                        </p>
                    </div>
                </div>
            </body>
            </html>
            """,
            officerName
        );
    }
    
    /**
     * Build verification rejected email
     */
    private String buildVerificationRejectedBody(String officerName, String reason) {
        return String.format("""
            <!DOCTYPE html>
            <html>
            <body style="font-family: Arial, sans-serif;">
                <div style="max-width: 600px; margin: 0 auto; padding: 20px;">
                    <div style="background: #DC2626; color: white; padding: 20px; text-align: center; border-radius: 5px;">
                        <h1>Verification Not Approved</h1>
                    </div>
                    <div style="padding: 20px;">
                        <h2>Hi %s,</h2>
                        <p>Unfortunately, your officer verification could not be approved at this time.</p>
                        <div style="background: #FEF2F2; border-left: 4px solid #DC2626; padding: 15px; margin: 20px 0;">
                            <p><strong>Reason:</strong></p>
                            <p>%s</p>
                        </div>
                        <p><strong>Next steps:</strong></p>
                        <ul>
                            <li>Review the reason for rejection</li>
                            <li>Update your documents if needed</li>
                            <li>Contact the administrator for assistance</li>
                        </ul>
                        <p>If you believe this is an error, please contact our support team.</p>
                    </div>
                </div>
            </body>
            </html>
            """,
            officerName,
            reason != null ? reason : "Details not provided"
        );
    }
    
    /**
     * Build password reset email
     */
    private String buildPasswordResetBody(String resetToken) {
        return String.format("""
            <!DOCTYPE html>
            <html>
            <body style="font-family: Arial, sans-serif;">
                <div style="max-width: 600px; margin: 0 auto; padding: 20px;">
                    <h2>Password Reset Request</h2>
                    <p>You requested to reset your password. Click the button below to proceed:</p>
                    <a href="https://issuetracker-jn0r.onrender.com/reset-password?token=%s" 
                       style="display: inline-block; padding: 12px 24px; background: #2563EB; 
                              color: white; text-decoration: none; border-radius: 5px; margin: 20px 0;">
                        Reset Password
                    </a>
                    <p style="color: #DC2626;"><strong>This link expires in 1 hour.</strong></p>
                    <p style="color: #666; font-size: 14px;">
                        If you didn't request this, please ignore this email and your password will remain unchanged.
                    </p>
                </div>
            </body>
            </html>
            """,
            resetToken
        );
    }
}
