package njikammbehou.test.dbdigitalg.gateway.docs;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.node.ArrayNode;
import com.fasterxml.jackson.databind.node.ObjectNode;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.MediaType;
import org.springframework.util.StringUtils;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.reactive.function.client.WebClient;

import java.net.URI;
import java.util.List;

@RestController
public class AggregatedOpenApiController {

    private final WebClient webClient;
    private final ObjectMapper objectMapper;
    private final List<ServiceSpec> serviceSpecs;

    public AggregatedOpenApiController(
            WebClient.Builder webClientBuilder,
            ObjectMapper objectMapper,
            @Value("${AUTHENTIFICATION_SERVICE_URL:http://authentification-service:8080}") String authServiceUrl,
            @Value("${RESERVATION_SERVICE_URL:http://reservation-service:8080}") String reservationServiceUrl,
            @Value("${COLIS_SERVICE_URL:http://colis-service:8080}") String colisServiceUrl
    ) {
        this.webClient = webClientBuilder.build();
        this.objectMapper = objectMapper;
        this.serviceSpecs = List.of(
                new ServiceSpec("Authentication API", authServiceUrl),
                new ServiceSpec("Reservation API", reservationServiceUrl),
                new ServiceSpec("Colis API", colisServiceUrl)
        );
    }

    @GetMapping(value = "/openapi/all", produces = MediaType.APPLICATION_JSON_VALUE)
    public JsonNode aggregatedOpenApi(org.springframework.http.server.reactive.ServerHttpRequest request) {
        ObjectNode merged = objectMapper.createObjectNode();
        merged.put("openapi", "3.1.0");

        ObjectNode info = merged.putObject("info");
        info.put("title", "Nkoabang Backend API");
        info.put("version", "1.0.0");
        info.put("description", "Combined API documentation for authentication, reservation, and colis services.");

        ArrayNode servers = merged.putArray("servers");
        servers.addObject().put("url", baseUrl(request));

        ObjectNode tags = objectMapper.createObjectNode();
        ObjectNode paths = objectMapper.createObjectNode();
        ObjectNode components = objectMapper.createObjectNode();

        for (ServiceSpec spec : serviceSpecs) {
            JsonNode source = fetchOpenApi(spec.baseUrl());
            mergeObjectNode(paths, source.path("paths"));
            mergeComponentSections(components, source.path("components"));
            collectTags(tags, source.path("tags"));
        }

        if (!tags.isEmpty()) {
            ArrayNode tagArray = merged.putArray("tags");
            tags.fields().forEachRemaining(entry -> tagArray.add(entry.getValue()));
        }
        if (!paths.isEmpty()) {
            merged.set("paths", paths);
        }
        if (!components.isEmpty()) {
            merged.set("components", components);
        }

        return merged;
    }

    private JsonNode fetchOpenApi(String baseUrl) {
        return webClient.get()
                .uri(URI.create(baseUrl + "/v3/api-docs"))
                .accept(MediaType.APPLICATION_JSON)
                .retrieve()
                .bodyToMono(JsonNode.class)
                .block();
    }

    private void mergeComponentSections(ObjectNode targetComponents, JsonNode sourceComponents) {
        if (!(sourceComponents instanceof ObjectNode sourceObject)) {
            return;
        }

        sourceObject.fields().forEachRemaining(sectionEntry -> {
            JsonNode existingSection = targetComponents.get(sectionEntry.getKey());
            ObjectNode targetSection = existingSection instanceof ObjectNode
                    ? (ObjectNode) existingSection
                    : targetComponents.putObject(sectionEntry.getKey());
            mergeObjectNode(targetSection, sectionEntry.getValue());
        });
    }

    private void collectTags(ObjectNode uniqueTags, JsonNode tagsNode) {
        if (!(tagsNode instanceof ArrayNode tagsArray)) {
            return;
        }

        tagsArray.forEach(tagNode -> {
            String tagName = tagNode.path("name").asText();
            if (!tagName.isBlank() && !uniqueTags.has(tagName)) {
                uniqueTags.set(tagName, tagNode);
            }
        });
    }

    private void mergeObjectNode(ObjectNode target, JsonNode source) {
        if (!(source instanceof ObjectNode sourceObject)) {
            return;
        }
        sourceObject.fields().forEachRemaining(entry -> target.set(entry.getKey(), entry.getValue()));
    }

    private String baseUrl(org.springframework.http.server.reactive.ServerHttpRequest request) {
        String forwardedProto = firstHeader(request, "X-Forwarded-Proto");
        String forwardedHost = firstHeader(request, "X-Forwarded-Host");
        String forwardedPort = firstHeader(request, "X-Forwarded-Port");

        if (StringUtils.hasText(forwardedProto) && StringUtils.hasText(forwardedHost)) {
            return forwardedBaseUrl(forwardedProto, forwardedHost, forwardedPort);
        }

        URI uri = request.getURI();
        int port = uri.getPort();
        String portSegment = port > 0 && port != 80 && port != 443 ? ":" + port : "";
        return uri.getScheme() + "://" + uri.getHost() + portSegment;
    }

    private String forwardedBaseUrl(String proto, String host, String port) {
        String normalizedProto = proto.split(",")[0].trim();
        String normalizedHost = host.split(",")[0].trim();
        String normalizedPort = StringUtils.hasText(port) ? port.split(",")[0].trim() : "";

        if (normalizedHost.contains(":")) {
            return normalizedProto + "://" + normalizedHost;
        }

        if (!StringUtils.hasText(normalizedPort) || "80".equals(normalizedPort) || "443".equals(normalizedPort)) {
            return normalizedProto + "://" + normalizedHost;
        }

        return normalizedProto + "://" + normalizedHost + ":" + normalizedPort;
    }

    private String firstHeader(org.springframework.http.server.reactive.ServerHttpRequest request, String name) {
        return request.getHeaders().getFirst(name);
    }

    private record ServiceSpec(String name, String baseUrl) {
    }
}
