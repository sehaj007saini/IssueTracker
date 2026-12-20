-- Create activity_logs table for audit trail
CREATE TABLE IF NOT EXISTS activity_logs (
    id BIGSERIAL PRIMARY KEY,
    user_id BIGINT,
    anonymous_id VARCHAR(50),
    action VARCHAR(100) NOT NULL,
    description TEXT,
    ip_address VARCHAR(50),
    user_agent VARCHAR(500),
    request_method VARCHAR(10),
    request_url VARCHAR(500),
    status_code INTEGER,
    execution_time_ms BIGINT,
    severity VARCHAR(20) DEFAULT 'INFO',
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    
    -- Foreign key
    CONSTRAINT fk_activity_log_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL,
    
    -- Check constraints
    CONSTRAINT chk_severity CHECK (severity IN ('INFO', 'WARNING', 'ERROR', 'CRITICAL'))
);

-- Create indexes for performance
CREATE INDEX idx_activity_logs_user_id ON activity_logs(user_id);
CREATE INDEX idx_activity_logs_anonymous_id ON activity_logs(anonymous_id);
CREATE INDEX idx_activity_logs_action ON activity_logs(action);
CREATE INDEX idx_activity_logs_severity ON activity_logs(severity);
CREATE INDEX idx_activity_logs_created_at ON activity_logs(created_at DESC);
CREATE INDEX idx_activity_logs_ip_address ON activity_logs(ip_address);

-- Composite index for common queries
CREATE INDEX idx_activity_logs_user_action_time ON activity_logs(user_id, action, created_at DESC);

-- Add comments
COMMENT ON TABLE activity_logs IS 'Audit trail for all user activities and system events';
COMMENT ON COLUMN activity_logs.severity IS 'Activity severity: INFO (normal), WARNING (suspicious), ERROR (failed), CRITICAL (security incident)';
COMMENT ON COLUMN activity_logs.anonymous_id IS 'Anonymous ID for privacy-preserving audit logs';
