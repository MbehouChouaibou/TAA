package njikammbehou.test.dbdigitalg.reservation.controller;

import jakarta.persistence.EntityNotFoundException;
import njikammbehou.test.dbdigitalg.reservation.policy.ReservationPolicyViolationException;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.HttpStatus;
import org.springframework.http.HttpStatusCode;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.FieldError;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import java.util.List;
import java.util.stream.Collectors;

@RestControllerAdvice
public class ReservationExceptionHandler {

    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<ApiError> handleValidation(MethodArgumentNotValidException ex) {
        List<String> details = ex.getBindingResult().getFieldErrors().stream()
                .map(this::formatFieldError)
                .collect(Collectors.toList());
        return ResponseEntity.badRequest().body(new ApiError("VALIDATION_ERROR", "Payload validation failed", details));
    }

    @ExceptionHandler(EntityNotFoundException.class)
    public ResponseEntity<ApiError> handleNotFound(EntityNotFoundException ex) {
        return ResponseEntity.status(HttpStatus.NOT_FOUND)
                .body(new ApiError("NOT_FOUND", ex.getMessage(), List.of()));
    }

    @ExceptionHandler(ReservationPolicyViolationException.class)
    public ResponseEntity<ApiError> handlePolicy(ReservationPolicyViolationException ex) {
        return ResponseEntity.status(HttpStatusCode.valueOf(422))
                .body(new ApiError("POLICY_VIOLATION", ex.getMessage(), List.of()));
    }

    @ExceptionHandler(DataIntegrityViolationException.class)
    public ResponseEntity<ApiError> handleDataIntegrity(DataIntegrityViolationException ex) {
        return ResponseEntity.status(HttpStatus.CONFLICT)
                .body(new ApiError("DATA_INTEGRITY", "Database constraint violation", List.of(ex.getRootCause() == null ? ex.getMessage() : ex.getRootCause().getMessage())));
    }

    private String formatFieldError(FieldError error) {
        return error.getField() + ": " + error.getDefaultMessage();
    }

    private record ApiError(String code, String message, List<String> details) {
    }
}
