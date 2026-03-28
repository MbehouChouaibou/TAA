package njikammbehou.test.dbdigitalg.reservation.dto;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.With;
import njikammbehou.test.dbdigitalg.reservation.model.BoardingStatus;
import njikammbehou.test.dbdigitalg.reservation.model.LanguagePreference;
import njikammbehou.test.dbdigitalg.reservation.model.PaymentMethod;
import njikammbehou.test.dbdigitalg.reservation.model.PriorityStatus;
import njikammbehou.test.dbdigitalg.reservation.model.ReservationStatus;
import njikammbehou.test.dbdigitalg.reservation.model.SecurityCheckStatus;
import njikammbehou.test.dbdigitalg.reservation.model.TicketType;

import java.time.Instant;
import java.time.LocalDateTime;
import java.util.LinkedHashSet;
import java.util.Set;
import java.util.UUID;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@With
@Schema(description = "Response payload returned after booking or fetching a reservation.")
public class ReservationResponse {

    private UUID id;
    private String customerName;
    private String customerEmail;
    private UUID routeId;
    private UUID tripId;
    private TicketType ticketType;
    private String busNumber;
    private String seatNumber;
    private String boardingStop;
    private String dropoffStop;
    private String asset;
    private LocalDateTime startAt;
    private LocalDateTime endAt;
    private LocalDateTime boardingTime;
    private Integer partySize;
    private UUID driverId;
    private String driverLicenseNumber;
    private String busDepot;
    private String terminalGate;
    private LanguagePreference languagePreference;
    private PaymentMethod paymentMethod;
    private String routeCode;
    private String ccnNumber;
    private String authorizationId;
    private PriorityStatus priorityStatus;
    private SecurityCheckStatus securityCheckStatus;
    private String passengerIdNumber;
    private String passportScanRef;
    @Builder.Default
    private Set<String> amenities = new LinkedHashSet<>();
    private String notes;
    private String currency;
    private BoardingStatus boardingStatus;
    private ReservationStatus status;
    private String cancellationReason;
    private Instant createdAt;
    private Instant updatedAt;
}
