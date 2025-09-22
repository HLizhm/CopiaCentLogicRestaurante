/**
 * Obtiene las acciones específicas para un item
 * @param {Array|Function} actions - Array de acciones o función que retorna acciones
 * @param {Object} item - Item actual de la tabla
 * @returns {Array} Array de acciones para el item
 */

export const getActionsForItem = (actions, item) => {
    if(typeof actions === 'function') {
        return actions(item) || [];
    }
    return actions || [];
}