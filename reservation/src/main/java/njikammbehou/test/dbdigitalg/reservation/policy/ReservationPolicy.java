package njikammbehou.test.dbdigitalg.reservation.policy;

import lombok.RequiredArgsConstructor;
import njikammbehou.test.dbdigitalg.reservation.dto.ReservationRequest;
import njikammbehou.test.dbdigitalg.reservation.model.TicketType;
import njikammbehou.test.dbdigitalg.reservation.repository.ReservationRepository;
import org.springframework.stereotype.Service;

import java.util.UUID;

@Service
@RequiredArgsConstructor
public class ReservationPolicy {

    private static final int MAX_SEATS_PER_TRIP = 60;

    private final ReservationRepository repository;

    public void validate(ReservationRequest request) {
        UUID tripId = request.getTripId();
        if (tripId == null) {
            throw new ReservationPolicyViolationException("Trip identifier is required to enforce availability.");
        }

        ensureSeatAvailable(tripId, request.getSeatNumber());
        ensureCapacity(tripId, request.getPartySize());
        enforceTicketPolicies(request.getTicketType(), request.getPartySize());
    }

    private void ensureSeatAvailable(UUID tripId, String seatNumber) {
        if (seatNumber == null) {
            return;
        }

        boolean alreadyBooked = repository.existsByTripIdAndSeatNumber(tripId, seatNumber);
        if (alreadyBooked) {
            throw new DuplicateSeatException("Seat " + seatNumber + " is already reserved for this trip.");
        }
    }

    private void ensureCapacity(UUID tripId, Integer partySize) {
        if (partySize == null || partySize <= 0) {
            return;
        }

        long booked = repository.countByTripId(tripId);
        if (booked + partySize > MAX_SEATS_PER_TRIP) {
            throw new ReservationPolicyViolationException("Trip capacity (" + MAX_SEATS_PER_TRIP + ") exceeded.");
        }
    }

    private void enforceTicketPolicies(TicketType ticketType, Integer partySize) {
        if (ticketType == TicketType.VIP && partySize != null && partySize > 5) {
            throw new ReservationPolicyViolationException("VIP bookings are limited to 5 seats per reservation.");
        }
    }
}
