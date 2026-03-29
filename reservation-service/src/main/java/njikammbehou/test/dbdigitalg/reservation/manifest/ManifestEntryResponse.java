package njikammbehou.test.dbdigitalg.reservation.manifest;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import njikammbehou.test.dbdigitalg.reservation.model.BoardingStatus;
import njikammbehou.test.dbdigitalg.reservation.model.PriorityStatus;

import java.time.Instant;
import java.time.LocalDateTime;
import java.util.UUID;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ManifestEntryResponse {

    private UUID reservationId;
    private UUID tripId;
    private String customerName;
    private String customerEmail;
    private String seatNumber;
    private String boardingStop;
    private String dropoffStop;
    private String busNumber;
    private String asset;
    private LocalDateTime startAt;
    private LocalDateTime endAt;
    private BoardingStatus boardingStatus;
    private PriorityStatus priorityStatus;
    private Instant createdAt;
}
