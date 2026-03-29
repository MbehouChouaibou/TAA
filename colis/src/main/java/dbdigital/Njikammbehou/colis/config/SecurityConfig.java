package dbdigital.Njikammbehou.colis.config;

import io.swagger.v3.oas.annotations.enums.SecuritySchemeIn;
import io.swagger.v3.oas.annotations.enums.SecuritySchemeType;
import io.swagger.v3.oas.annotations.security.SecurityScheme;
import org.springframework.boot.context.properties.EnableConfigurationProperties;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.core.convert.converter.Converter;
import org.springframework.http.HttpStatus;
import org.springframework.http.HttpMethod;
import org.springframework.http.MediaType;
import org.springframework.http.ProblemDetail;
import org.springframework.security.authentication.AbstractAuthenticationToken;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configurers.AbstractHttpConfigurer;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.oauth2.core.DelegatingOAuth2TokenValidator;
import org.springframework.security.oauth2.core.OAuth2TokenValidator;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.security.oauth2.jwt.JwtDecoder;
import org.springframework.security.oauth2.jwt.JwtValidators;
import org.springframework.security.oauth2.jwt.NimbusJwtDecoder;
import org.springframework.security.oauth2.server.resource.authentication.JwtAuthenticationToken;
import org.springframework.security.oauth2.server.resource.authentication.JwtGrantedAuthoritiesConverter;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.AuthenticationEntryPoint;
import org.springframework.security.web.access.AccessDeniedHandler;
import org.springframework.util.StringUtils;

import javax.crypto.spec.SecretKeySpec;
import java.io.IOException;
import java.net.URI;
import java.nio.charset.StandardCharsets;
import java.util.Arrays;
import java.util.Collection;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;

@Configuration
@EnableConfigurationProperties(SecurityJwtProperties.class)
@SecurityScheme(
        name = "bearerAuth",
        type = SecuritySchemeType.HTTP,
        scheme = "bearer",
        bearerFormat = "JWT",
        in = SecuritySchemeIn.HEADER
)
public class SecurityConfig {

    private static final String[] PUBLIC_ENDPOINTS = {
            "/v3/api-docs/**",
            "/swagger-ui/**",
            "/swagger-ui.html",
            "/actuator/health",
            "/actuator/health/**",
            "/error"
    };

    @Bean
    SecurityFilterChain securityFilterChain(
            HttpSecurity http,
            SecurityJwtProperties properties,
            JwtDecoder jwtDecoder,
            Converter<Jwt, ? extends AbstractAuthenticationToken> jwtAuthenticationConverter,
            AuthenticationEntryPoint authenticationEntryPoint,
            AccessDeniedHandler accessDeniedHandler
    ) throws Exception {
        http
                .csrf(AbstractHttpConfigurer::disable)
                .cors(Customizer.withDefaults())
                .sessionManagement(session -> session.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
                .authorizeHttpRequests(authorize -> authorize
                        .requestMatchers(PUBLIC_ENDPOINTS).permitAll()
                        .requestMatchers(HttpMethod.GET, "/api/colis/**").hasAnyAuthority(authoritiesFor(properties.readRoles()))
                        .requestMatchers(HttpMethod.POST, "/api/colis").hasAnyAuthority(authoritiesFor(properties.manageRoles()))
                        .requestMatchers(HttpMethod.PUT, "/api/colis/**").hasAnyAuthority(authoritiesFor(properties.manageRoles()))
                        .requestMatchers(HttpMethod.PATCH, "/api/colis/*/status").hasAnyAuthority(authoritiesFor(properties.statusRoles()))
                        .requestMatchers("/api/colis/**").denyAll()
                        .anyRequest().authenticated()
                )
                .exceptionHandling(exceptions -> exceptions
                        .authenticationEntryPoint(authenticationEntryPoint)
                        .accessDeniedHandler(accessDeniedHandler)
                )
                .oauth2ResourceServer(oauth2 -> oauth2
                        .jwt(jwt -> jwt
                                .decoder(jwtDecoder)
                                .jwtAuthenticationConverter(jwtAuthenticationConverter)
                        )
                );

        return http.build();
    }

    @Bean
    JwtDecoder jwtDecoder(SecurityJwtProperties properties) {
        SecretKeySpec secretKey = new SecretKeySpec(properties.secretKey().getBytes(StandardCharsets.UTF_8), "HmacSHA256");
        NimbusJwtDecoder decoder = NimbusJwtDecoder.withSecretKey(secretKey).build();

        OAuth2TokenValidator<Jwt> validator = JwtValidators.createDefault();
        if (StringUtils.hasText(properties.issuer())) {
            validator = new DelegatingOAuth2TokenValidator<>(
                    JwtValidators.createDefaultWithIssuer(properties.issuer())
            );
        }

        decoder.setJwtValidator(validator);
        return decoder;
    }

    @Bean
    Converter<Jwt, ? extends AbstractAuthenticationToken> jwtAuthenticationConverter(SecurityJwtProperties properties) {
        JwtGrantedAuthoritiesConverter scopeAuthoritiesConverter = new JwtGrantedAuthoritiesConverter();

        return jwt -> {
            Collection<GrantedAuthority> scopeAuthorities = scopeAuthoritiesConverter.convert(jwt);
            if (scopeAuthorities == null) {
                scopeAuthorities = List.of();
            }
            Set<GrantedAuthority> authorities = new LinkedHashSet<>(scopeAuthorities);

            extractClaimValues(jwt.getClaims().get(properties.roleClaim())).stream()
                    .map(SecurityConfig::asRoleAuthority)
                    .map(SimpleGrantedAuthority::new)
                    .forEach(authorities::add);

            extractClaimValues(jwt.getClaims().get(properties.authoritiesClaim())).stream()
                    .map(String::trim)
                    .filter(StringUtils::hasText)
                    .map(SimpleGrantedAuthority::new)
                    .forEach(authorities::add);

            extractRealmRoles(jwt).stream()
                    .map(SecurityConfig::asRoleAuthority)
                    .map(SimpleGrantedAuthority::new)
                    .forEach(authorities::add);

            return new JwtAuthenticationToken(jwt, authorities, principalName(jwt));
        };
    }

    @Bean
    AuthenticationEntryPoint authenticationEntryPoint() {
        return (request, response, exception) -> writeProblem(
                response,
                HttpStatus.UNAUTHORIZED,
                "Authentication Required",
                "A valid bearer token is required to access this service.",
                URI.create("https://colis.local/errors/authentication")
        );
    }

    @Bean
    AccessDeniedHandler accessDeniedHandler() {
        return (request, response, exception) -> writeProblem(
                response,
                HttpStatus.FORBIDDEN,
                "Access Denied",
                "The supplied token does not have the required role for this service.",
                URI.create("https://colis.local/errors/access-denied")
        );
    }

    private static String[] authoritiesFor(List<String> roles) {
        return roles.stream()
                .map(SecurityConfig::asRoleAuthority)
                .toArray(String[]::new);
    }

    private static String asRoleAuthority(String role) {
        String trimmed = role.trim();
        return trimmed.startsWith("ROLE_") ? trimmed : "ROLE_" + trimmed;
    }

    private static Collection<String> extractClaimValues(Object claimValue) {
        if (claimValue == null) {
            return List.of();
        }
        if (claimValue instanceof String rawValue) {
            return Arrays.stream(rawValue.split("[,\\s]+"))
                    .map(String::trim)
                    .filter(StringUtils::hasText)
                    .toList();
        }
        if (claimValue instanceof Collection<?> values) {
            return values.stream()
                    .map(String::valueOf)
                    .map(String::trim)
                    .filter(StringUtils::hasText)
                    .toList();
        }
        return List.of(String.valueOf(claimValue).trim());
    }

    private static Collection<String> extractRealmRoles(Jwt jwt) {
        Object realmAccess = jwt.getClaims().get("realm_access");
        if (!(realmAccess instanceof Map<?, ?> realmAccessMap)) {
            return List.of();
        }
        return extractClaimValues(realmAccessMap.get("roles"));
    }

    private static String principalName(Jwt jwt) {
        if (StringUtils.hasText(jwt.getSubject())) {
            return jwt.getSubject();
        }
        String clientId = jwt.getClaimAsString("client_id");
        return StringUtils.hasText(clientId) ? clientId : "service-account";
    }

    private static void writeProblem(
            jakarta.servlet.http.HttpServletResponse response,
            HttpStatus status,
            String title,
            String detail,
            URI type
    ) throws IOException {
        ProblemDetail problemDetail = ProblemDetail.forStatusAndDetail(status, detail);
        problemDetail.setTitle(title);
        problemDetail.setType(type);

        response.setStatus(status.value());
        response.setContentType(MediaType.APPLICATION_PROBLEM_JSON_VALUE);
        response.getWriter().write("""
                {
                  "type": "%s",
                  "title": "%s",
                  "status": %d,
                  "detail": "%s"
                }
                """.formatted(
                problemDetail.getType(),
                problemDetail.getTitle(),
                problemDetail.getStatus(),
                problemDetail.getDetail()
        ));
    }
}
