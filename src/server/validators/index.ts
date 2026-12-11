import { DevvitRouteDefinition, DevvitRouteType } from "devvit-routes-helper";
import { handleValidateDomains } from "./validateDomains.js";
import { handleSelectFieldHasOptionChosen } from "./selectFieldHasOptionChosen.js";
import { handleValidateNumberGreaterThanZero, handleValidateNumberGreaterThanOrEqualToZero } from "./validateNumeric.js";
import { handleStringNoLongerThan100 } from "./validateStringLengthNoLongerThan100.js";

export const validatorRoutes: DevvitRouteDefinition = [
    {
        type: DevvitRouteType.SettingsValidator,
        path: "/internal/validators/domains",
        handler: handleValidateDomains,
    },
    {
        type: DevvitRouteType.SettingsValidator,
        path: "/internal/validators/select-field-has-option-chosen",
        handler: handleSelectFieldHasOptionChosen,
    },
    {
        type: DevvitRouteType.SettingsValidator,
        path: "/internal/validators/number-field-positive",
        handler: handleValidateNumberGreaterThanZero,
    },
    {
        type: DevvitRouteType.SettingsValidator,
        path: "/internal/validators/number-field-gteq-zero",
        handler: handleValidateNumberGreaterThanOrEqualToZero,
    },
    {
        type: DevvitRouteType.SettingsValidator,
        path: "/internal/validators/string-field-max-length-100",
        handler: handleStringNoLongerThan100,
    },
];
