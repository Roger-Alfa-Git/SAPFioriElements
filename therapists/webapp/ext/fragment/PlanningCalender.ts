import ExtensionAPI from 'sap/fe/core/ExtensionAPI';
import UI5Event from 'sap/ui/base/Event';
import MessageToast from 'sap/m/MessageToast';

/**
 * Generated event handler.
 *
 * @param this reference to the 'this' that the event handler is bound to.
 * @param event the event object provided by the event provider.
 */


/**
 * Type01 - Anaranjado
 * Type02 - Rojo
 * Type03 - Rojo claro
 * Type04 - Rojo mas claro
 * Type05 - Violeta
 * Type06 - Azul
 * Type07 - Verde claro
 * Type08 - Verde
 * Type09 - Gris
 * Type10 - Morado
 */

export function status (this: ExtensionAPI, sStatu: string) {
    switch (sStatu) {
        case 'Pending': return 'Type02';
        case 'OnHold': return 'Type01';
        case 'Confirmed': return 'Type08';
        default: return 'Type10';
    }
}