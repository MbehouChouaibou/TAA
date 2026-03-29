package njikammbehou.test.dbdigitalg.reservation.model;

import io.swagger.v3.oas.annotations.media.Schema;

@Schema(description = "Preferred customer language for confirmations.")
public enum LanguagePreference {

    @Schema(description = "French (most widely spoken in urban Cameroon).")
    FR,

    @Schema(description = "English.")
    EN,

    @Schema(description = "Local languages (Bassa/Bamiléké, etc.).")
    LOCAL
}
