package njikammbehou.test.dbdigitalg.reservation.config;

import io.swagger.v3.oas.models.Components;
import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Contact;
import io.swagger.v3.oas.models.info.Info;
import io.swagger.v3.oas.models.info.License;
import io.swagger.v3.oas.models.security.SecurityRequirement;
import io.swagger.v3.oas.models.security.SecurityScheme;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class OpenApiConfig {

    private static final String SECURITY_SCHEME_NAME = "BearerAuth";

    @Bean
    public OpenAPI reservationOpenAPI() {
        return new OpenAPI()
                .addSecurityItem(new SecurityRequirement().addList(SECURITY_SCHEME_NAME))
                .components(new Components().addSecuritySchemes(SECURITY_SCHEME_NAME,
                        new SecurityScheme()
                                .name("Authorization")
                                .type(SecurityScheme.Type.HTTP)
                                .scheme("bearer")
                                .bearerFormat("JWT")
                                .description("Send the JWT obtained from /api/auth/login")))
                .info(new Info()
                        .title("Reservation API")
                        .version("0.1.0")
                        .description("Produces camel-coded responses for the bus operator reservation service. All timestamps are stored in UTC and displayed in `Africa/Douala` time zone.")
                        .contact(new Contact().name("DB Digitalg").email("support@dbdigitalg.com"))
                        .license(new License().name("MIT").url("https://opensource.org/licenses/MIT")));
    }
}
