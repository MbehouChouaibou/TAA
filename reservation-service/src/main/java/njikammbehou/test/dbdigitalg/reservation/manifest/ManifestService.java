package njikammbehou.test.dbdigitalg.reservation.manifest;

import njikammbehou.test.dbdigitalg.reservation.event.ReservationBookedEvent;

import java.util.List;
import java.util.UUID;

public interface ManifestService {

    void record(ReservationBookedEvent event);

    List<ManifestEntry> listByTrip(UUID tripId);
}
