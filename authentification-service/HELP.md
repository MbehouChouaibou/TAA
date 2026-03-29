# Getting Started

## Security Configuration

**IMPORTANT**: For production deployment, generate a strong JWT secret key:

```bash
# Linux/Mac
openssl rand -hex 32

# Windows PowerShell
[System.BitConverter]::ToString((New-Object System.Security.Cryptography.RNGCryptoServiceProvider).GetBytes(32)).Replace('-','').ToLower()
```

Use this key for the `SECURITY_JWT_SECRET_KEY` environment variable.

## Database Migrations

The application uses Flyway for database schema versioning. Migration scripts are located in `src/main/resources/db/migration/`.

For production:
- Set `SPRING_JPA_HIBERNATE_DDL_AUTO=validate` (Flyway handles schema changes)
- Flyway runs automatically on startup
- Never modify existing migration scripts

## Reference Documentation

For further reference, please consider the following sections:

* [Official Apache Maven documentation](https://maven.apache.org/guides/index.html)
* [Spring Boot Maven Plugin Reference Guide](https://docs.spring.io/spring-boot/4.0.4/maven-plugin)
* [Create an OCI image](https://docs.spring.io/spring-boot/4.0.4/maven-plugin/build-image.html)
* [Spring Data JPA](https://docs.spring.io/spring-boot/4.0.4/reference/data/sql.html#data.sql.jpa-and-spring-data)
* [Spring Boot DevTools](https://docs.spring.io/spring-boot/4.0.4/reference/using/devtools.html)
* [SpringDoc OpenAPI](https://springdoc.org/)
* [Spring Web](https://docs.spring.io/spring-boot/4.0.4/reference/web/servlet.html)

### Guides

The following guides illustrate how to use some features concretely:

* [Accessing Data with JPA](https://spring.io/guides/gs/accessing-data-jpa/)
* [SpringDoc OpenAPI](https://github.com/springdoc/springdoc-openapi-demos/)
* [Bu# create DPackage package structure under src/main/java\njikammbehou\test\dbDigitat
$dirs = @(
  src\main\java\njikammbehou\test\dbDigitat\dpackage\model,
  src\main\java\njikammbehou\test\dbDigitat\dpackage\repository,
  src\main\java\njikammbehou\test\dbDigitat\dpackage\dto,
  src\main\java\njikammbehou\test\dbDigitat\dpackage\mapper,
  src\main\java\njikammbehou\test\dbDigitat\dpackage\service,
  src\main\java\njikammbehou\test\dbDigitat\dpackage\service\impl,
  src\main\java\njikammbehou\test\dbDigitat\dpackage\controller,
  src\main\java\njikammbehou\test\dbDigitat\dpackage\config
)

foreach ($d in $dirs) {
  if (-not (Test-Path $d)) { New-Item -ItemType Directory -Path $d -Force | Out-Null }
}nt with Spring MVC](https://spring.io/guides/gs/serving-web-content/)
* [Building REST services with Spring](https://spring.io/guides/tutorials/rest/)

### Maven Parent overrides

Due to Maven's design, elements are inherited from the parent POM to the project POM.
While most of the inheritance is fine, it also inherits unwanted elements like `<license>` and `<developers>` from the
parent.
To prevent this, the project POM contains empty overrides for these elements.
If you manually switch to a different parent and actually want the inheritance, you need to remove those overrides.

