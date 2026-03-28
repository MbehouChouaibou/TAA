package njikammbehou.test.dbdigitalg.reservation.policy;

public class DuplicateSeatException extends ReservationPolicyViolationException {

    public DuplicateSeatException(String message) {
        super(message);
    }

    public DuplicateSeatException(String message, Throwable cause) {
        super(message, cause);
    }
}
