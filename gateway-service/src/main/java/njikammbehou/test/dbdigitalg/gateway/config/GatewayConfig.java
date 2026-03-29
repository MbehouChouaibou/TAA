package njikammbehou.test.dbdigitalg.gateway.config;

import io.github.resilience4j.circuitbreaker.CircuitBreaker;
import io.github.resilience4j.core.registry.EntryAddedEvent;
import io.github.resilience4j.core.registry.RegistryEventConsumer;
import io.github.resilience4j.circuitbreaker.CircuitBreakerRegistry;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.cloud.gateway.route.RouteLocator;
import org.springframework.cloud.gateway.route.builder.RouteLocatorBuilder;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import java.util.function.Function;
import org.springframework.web.server.ServerWebExchange;

@Configuration
public class GatewayConfig {

        private static final Logger logger = LoggerFactory.getLogger(GatewayConfig.class);

        @Value("${AUTHENTIFICATION_SERVICE_URL:http://authentification-service:8080}")
        private String authentificationServiceUrl;

        @Value("${COLIS_SERVICE_URL:http://colis-service:8080}")
        private String colisServiceUrl;

        @Value("${RESERVATION_SERVICE_URL:http://reservation-service:8080}")
        private String reservationServiceUrl;

        @Bean
        public RouteLocator customRouteLocator(RouteLocatorBuilder builder,
                        CircuitBreakerRegistry circuitBreakerRegistry) {
                return builder.routes()
                                // Auth service routes
                                .route("auth-service", r -> r
                                                .path("/api/auth/**")
                                                .uri(authentificationServiceUrl))
                                .route("auth-login", r -> r
                                                .path("/auth/login", "/auth/register", "/auth/refresh")
                                                .uri(authentificationServiceUrl))

                                // Reservation service routes with resilience patterns
                                .route("reservation-service", r -> r
                                                .path("/api/reservations/**")
                                                .filter((exchange, chain) -> {
                                                        logger.debug("Routing to reservation service: {}",
                                                                        exchange.getRequest().getURI());
                                                        return chain.filter(exchange);
                                                })
                                                .circuitBreaker(config -> config
                                                                .setName("reservation-service")
                                                                .setFallbackUri("forward:/api/reservations/fallback"))
                                                .uri(reservationServiceUrl))

                                .route("reservation-service-fallback", r -> r
                                                .path("/api/reservations/fallback")
                                                .uri("forward:/fallback"))

                                // Colis service routes with resilience patterns
                                .route("colis-service", r -> r
                                                .path("/api/colis/**")
                                                .filter((exchange, chain) -> {
                                                        logger.debug("Routing to colis service: {}",
                                                                        exchange.getRequest().getURI());
                                                        return chain.filter(exchange);
                                                })
                                                .circuitBreaker(config -> config
                                                                .setName("colis-service")
                                                                .setFallbackUri("forward:/api/colis/fallback"))
                                                .uri(colisServiceUrl))

                                .route("colis-service-fallback", r -> r
                                                .path("/api/colis/fallback")
                                                .uri("forward:/fallback"))

                                // Health check routes (bypass auth)
                                .route("health-auth", r -> r
                                                .path("/auth/health/**")
                                                .uri(authentificationServiceUrl))
                                .route("health-reservation", r -> r
                                                .path("/reservations/health/**")
                                                .uri(reservationServiceUrl))
                                .route("health-colis", r -> r
                                                .path("/colis/health/**")
                                                .uri(colisServiceUrl))

                                .build();
        }

        @Bean
        public RegistryEventConsumer<CircuitBreaker> myRegistryEventConsumer(
                        CircuitBreakerRegistry circuitBreakerRegistry) {
                return new RegistryEventConsumer<CircuitBreaker>() {
                        @Override
                        public void onEntryAddedEvent(EntryAddedEvent<CircuitBreaker> entryAddedEvent) {
                                CircuitBreaker circuitBreaker = entryAddedEvent.getAddedEntry();
                                logger.info("CircuitBreaker '{}' registered with configuration: {}",
                                                circuitBreaker.getName(), circuitBreaker.getCircuitBreakerConfig());
                                circuitBreaker.getEventPublisher()
                                                .onStateTransition(event -> logger.warn(
                                                                "CircuitBreaker '{}' state transition: {} -> {}",
                                                                circuitBreaker.getName(),
                                                                event.getStateTransition().getFromState(),
                                                                event.getStateTransition().getToState()))
                                                .onError(event -> logger.error("CircuitBreaker '{}' recorded error",
                                                                circuitBreaker.getName()))
                                                .onSuccess(event -> logger.debug("CircuitBreaker '{}' recorded success",
                                                                circuitBreaker.getName()));
                        }

                        @Override
                        public void onEntryRemovedEvent(
                                        io.github.resilience4j.core.registry.EntryRemovedEvent<CircuitBreaker> entryRemovedEvent) {
                        }

                        @Override
                        public void onEntryReplacedEvent(
                                        io.github.resilience4j.core.registry.EntryReplacedEvent<CircuitBreaker> entryReplacedEvent) {
                        }
                };
        }
}