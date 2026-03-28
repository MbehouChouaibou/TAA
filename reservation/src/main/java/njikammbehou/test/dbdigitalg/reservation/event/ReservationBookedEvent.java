package njikammbehou.test.dbdigitalg.reservation.event;

import njikammbehou.test.dbdigitalg.reservation.model.BoardingStatus;
import njikammbehou.test.dbdigitalg.reservation.model.PriorityStatus;

import java.time.LocalDateTime;
import java.util.UUID;

public record ReservationBookedEvent(
        UUID reservationId,
        UUID tripId,
        String customerName,
        String customerEmail,
        LocalDateTime startAt,
        LocalDateTime endAt,
        String seatNumber,
        String boardingStop,
        String dropoffStop,
        String busNumber,
        String asset,
        BoardingStatus boardingStatus,
        PriorityStatus priorityStatus
) {
}
