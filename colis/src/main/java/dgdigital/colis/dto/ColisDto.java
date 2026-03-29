package dgdigital.colis.dto;

import dgdigital.colis.model.DeliveryPriority;
import dgdigital.colis.model.ParcelStatus;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.FutureOrPresent;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import jakarta.validation.constraints.PositiveOrZero;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.Set;
import java.util.UUID;

public record ColisDto(
        UUID id,
        @Schema(description = "Unique tracking number shared with the customer.")
        String trackingNumber,
        @NotBlank(message = "Sender name is required.")
        String senderName,
        @NotBlank(message = "Sender phone is required.")
        String senderPhone,
        @Email(message = "Sender email must be valid.")
        @NotBlank(message = "Sender email is required.")
        String senderEmail,
        @NotBlank(message = "Recipient name is required.")
        String recipientName,
        @NotBlank(message = "Recipient phone is required.")
        String recipientPhone,
        @Email(message = "Recipient email must be valid.")
        @NotBlank(message = "Recipient email is required.")
        String recipientEmail,
        @NotBlank(message = "Origin is required.")
        String origin,
        @NotBlank(message = "Destination is required.")
        String destination,
        @NotBlank(message = "Contents summary is required.")
        String contentsSummary,
        @NotNull(message = "Weight is required.")
        @Positive(message = "Weight must be positive.")
        BigDecimal weightKg,
        @PositiveOrZero(message = "Declared value cannot be negative.")
        BigDecimal declaredValue,
        @PositiveOrZero(message = "Shipping fee cannot be negative.")
        BigDecimal shippingFee,
        String currency,
        ParcelStatus status,
        DeliveryPriority priority,
        String currentLocation,
        @FutureOrPresent(message = "Expected delivery date cannot be in the past.")
        LocalDateTime expectedDeliveryAt,
        Set<String> handlingInstructions,
        String notes) {
}
