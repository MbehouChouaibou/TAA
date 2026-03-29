package njikammbehou.test.dbdigitalg.gateway.controller;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import java.util.HashMap;
import java.util.Map;
import java.time.LocalDateTime;

@RestController
@RequestMapping("/api/reservations")
public class FallbackController {

    @GetMapping("/fallback")
    public ResponseEntity<Map<String, Object>> reservationServiceFallback() {
        Map<String, Object> response = new HashMap<>();
        response.put("status", "SERVICE_UNAVAILABLE");
        response.put("message", "Reservation service is currently unavailable. Please try again later.");
        response.put("timestamp", LocalDateTime.now());
        response.put("service", "reservation-service");

        return ResponseEntity
                .status(HttpStatus.SERVICE_UNAVAILABLE)
                .body(response);
    }
}
