package njikammbehou.test.dbdigitalg.reservation.manifest;

import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import njikammbehou.test.dbdigitalg.reservation.event.ReservationBookedEvent;
import org.springframework.context.event.EventListener;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
class ManifestServiceImpl implements ManifestService {

    private final ManifestRepository repository;

    @Override
    @Transactional
    public void record(ReservationBookedEvent event) {
        ManifestEntry entry = ManifestEntry.builder()
                .reservationId(event.reservationId())
                .tripId(event.tripId())
                .customerName(event.customerName())
                .customerEmail(event.customerEmail())
                .seatNumber(event.seatNumber())
                .boardingStop(event.boardingStop())
                .dropoffStop(event.dropoffStop())
                .busNumber(event.busNumber())
                .asset(event.asset())
                .startAt(event.startAt())
                .endAt(event.endAt())
                .boardingStatus(event.boardingStatus())
                .priorityStatus(event.priorityStatus())
                .build();
        repository.save(entry);
    }

    @Override
    public List<ManifestEntry> listByTrip(UUID tripId) {
        return repository.findByTripIdOrderBySeatNumber(tripId);
    }

    @EventListener
    public void onReservationBooked(ReservationBookedEvent event) {
        record(event);
    }
}
