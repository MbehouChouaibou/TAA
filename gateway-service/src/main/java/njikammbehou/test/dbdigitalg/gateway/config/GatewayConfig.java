package njikammbehou.test.dbdigitalg.gateway.config;

import org.springframework.cloud.gateway.route.RouteLocator;
import org.springframework.cloud.gateway.route.builder.RouteLocatorBuilder;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class GatewayConfig {

    @Bean
    public RouteLocator customRouteLocator(RouteLocatorBuilder builder) {
        return builder.routes()
            // Auth service routes
            .route("auth-service", r -> r
                .path("/api/auth/**")
                .uri("http://auth-service:8081"))
            .route("auth-login", r -> r
                .path("/auth/login", "/auth/register", "/auth/refresh")
                .uri("http://auth-service:8081"))

            // Reservation service routes
            .route("reservation-service", r -> r
                .path("/api/reservations/**")
                .uri("http://reservation-service:8082"))

            // Colis service routes
            .route("colis-service", r -> r
                .path("/api/colis/**")
                .uri("http://colis-service:8083"))

            // Health check routes (bypass auth)
            .route("health-auth", r -> r
                .path("/auth/health/**")
                .uri("http://auth-service:8081"))
            .route("health-reservation", r -> r
                .path("/reservations/health/**")
                .uri("http://reservation-service:8082"))
            .route("health-colis", r -> r
                .path("/colis/health/**")
                .uri("http://colis-service:8083"))

            .build();
    }
}