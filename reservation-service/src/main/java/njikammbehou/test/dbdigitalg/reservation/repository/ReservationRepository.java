package njikammbehou.test.dbdigitalg.reservation.repository;

import njikammbehou.test.dbdigitalg.reservation.model.Reservation;
import njikammbehou.test.dbdigitalg.reservation.model.ReservationStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.UUID;

public interface ReservationRepository extends JpaRepository<Reservation, UUID> {

    Page<Reservation> findByStatus(ReservationStatus status, Pageable pageable);

    Page<Reservation> findByCustomerEmail(String customerEmail, Pageable pageable);

    Page<Reservation> findByCustomerEmailAndStatus(String customerEmail, ReservationStatus status, Pageable pageable);

    boolean existsByTripIdAndSeatNumber(UUID tripId, String seatNumber);

    long countByTripId(UUID tripId);
}
