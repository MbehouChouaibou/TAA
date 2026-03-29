package dgdigital.colis;

import io.swagger.v3.oas.annotations.OpenAPIDefinition;
import io.swagger.v3.oas.annotations.info.Contact;
import io.swagger.v3.oas.annotations.info.Info;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
@OpenAPIDefinition(
        info = @Info(
                title = "Colis API",
                description = "API for managing parcel creation, tracking, and delivery updates.",
                version = "v1",
                contact = @Contact(name = "Colis Team", email = "support@colis.local")
        )
)
public class ColisApplication {

    public static void main(String[] args) {
        SpringApplication.run(ColisApplication.class, args);
    }
}
