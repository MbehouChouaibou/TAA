package njikammbehou.test.dbdigitalg.reservation.dto;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.Future;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.Singular;
import lombok.With;
import njikammbehou.test.dbdigitalg.reservation.model.BoardingStatus;
import njikammbehou.test.dbdigitalg.reservation.model.LanguagePreference;
import njikammbehou.test.dbdigitalg.reservation.model.PaymentMethod;
import njikammbehou.test.dbdigitalg.reservation.model.PriorityStatus;
import njikammbehou.test.dbdigitalg.reservation.model.SecurityCheckStatus;
import njikammbehou.test.dbdigitalg.reservation.model.TicketType;

import java.time.LocalDateTime;
import java.util.Set;
import java.util.UUID;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@With
@Schema(description = "Payload for creating or updating bus reservations.")
public class ReservationRequest {

    @NotNull(message = "A route identifier must be supplied.")
    private UUID routeId;

    private UUID tripId;

    @NotNull(message = "Ticket type is required.")
    private TicketType ticketType;

    private String busNumber;

    private String seatNumber;

    private String boardingStop;

    private String dropoffStop;

    @NotBlank(message = "Asset/location is required.")
    private String asset;

    @NotNull(message = "Start time is required.")
    @Future(message = "Start time must be in the future.")
    private LocalDateTime startAt;

    @NotNull(message = "End time is required.")
    @Future(message = "End time must be in the future.")
    private LocalDateTime endAt;

    private LocalDateTime boardingTime;

    @NotNull(message = "Party size is required.")
    @Positive(message = "Party size must be greater than zero.")
    private Integer partySize;

    private UUID driverId;

    private String driverLicenseNumber;

    private String busDepot;

    private String terminalGate;

    @NotNull(message = "Language preference is required.")
    private LanguagePreference languagePreference;

    @NotNull(message = "Payment method is required.")
    private PaymentMethod paymentMethod;

    private String routeCode;

    private String ccnNumber;

    private String authorizationId;

    private PriorityStatus priorityStatus;

    private SecurityCheckStatus securityCheckStatus;

    private String passengerIdNumber;

    private String passportScanRef;

    @Singular("amenity")
    private Set<String> amenities;

    private String notes;

    @Builder.Default
    private String currency = "XAF";

    private BoardingStatus boardingStatus;
}
