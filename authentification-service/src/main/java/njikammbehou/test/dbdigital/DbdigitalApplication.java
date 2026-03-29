package njikammbehou.test.dbdigital;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.context.properties.ConfigurationPropertiesScan;

@SpringBootApplication
@ConfigurationPropertiesScan
public class DbdigitalApplication {
    public static void main(String[] args) {
        SpringApplication.run(DbdigitalApplication.class, args);
    }
}

