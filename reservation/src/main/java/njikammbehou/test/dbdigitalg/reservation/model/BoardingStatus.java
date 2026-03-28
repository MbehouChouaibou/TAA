package njikammbehou.test.dbdigitalg.reservation.model;

import io.swagger.v3.oas.annotations.media.Schema;

@Schema(description = "Tracks boarding progress for each passenger.")
public enum BoardingStatus {

    @Schema(description = "Passenger is scheduled but has not arrived at the gate yet.")
    SCHEDULED,

    @Schema(description = "Passenger has boarded the bus.")
    BOARDED,

    @Schema(description = "Passenger did not show up for the trip.")
    NO_SHOW,

    @Schema(description = "Passenger was denied boarding due to an issue.")
    FAILED
}
