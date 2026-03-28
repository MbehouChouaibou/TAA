package njikammbehou.test.dbdigitalg.reservation.policy;

public class ReservationPolicyViolationException extends RuntimeException {

    public ReservationPolicyViolationException(String message) {
        super(message);
    }

    public ReservationPolicyViolationException(String message, Throwable cause) {
        super(message, cause);
    }
}
