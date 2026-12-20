package com.localproblems.os.config;

import io.github.bucket4j.Bandwidth;
import io.github.bucket4j.Bucket;
import io.github.bucket4j.Refill;
import org.springframework.context.annotation.Configuration;

import java.time.Duration;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

/**
 * Rate Limiting Configuration
 * Prevents API abuse and DDoS attacks
 */
@Configuration
public class RateLimitingConfig {
    
    private final Map<String, Bucket> cache = new ConcurrentHashMap<>();
    
    /**
     * Get rate limiter bucket for IP address
     * Default: 100 requests per minute
     */
    public Bucket resolveBucket(String ipAddress) {
        return cache.computeIfAbsent(ipAddress, k -> createNewBucket());
    }
    
    /**
     * Create new rate limit bucket
     * Allows 100 requests per minute with burst of 10
     */
    private Bucket createNewBucket() {
        Bandwidth limit = Bandwidth.classic(100, Refill.intervally(100, Duration.ofMinutes(1)));
        return Bucket.builder()
                .addLimit(limit)
                .build();
    }
    
    /**
     * Stricter rate limit for sensitive operations
     * 10 requests per minute
     */
    public Bucket resolveStrictBucket(String ipAddress) {
        String key = "strict_" + ipAddress;
        return cache.computeIfAbsent(key, k -> createStrictBucket());
    }
    
    private Bucket createStrictBucket() {
        Bandwidth limit = Bandwidth.classic(10, Refill.intervally(10, Duration.ofMinutes(1)));
        return Bucket.builder()
                .addLimit(limit)
                .build();
    }
}
