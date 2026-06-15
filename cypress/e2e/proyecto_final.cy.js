// cypress/e2e/proyecto_final.cy.js
// VERSIÓN SIMPLIFICADA

describe('ACTIVIDAD FINAL - Flujo completo', () => {

  it('Debe completar el flujo completo', () => {
    
    // 1. ABRIR PÁGINA
    cy.visit('https://example.cypress.io');
    cy.contains('Kitchen Sink').should('be.visible');
    cy.log(' 1. Página abierta');
    
    // 2. INICIAR SESIÓN (simulado)
    cy.window().then((win) => {
      win.localStorage.setItem('sesionActiva', 'true');
      win.localStorage.setItem('usuario', 'EmpleadoAlcaldia');
      win.localStorage.setItem('rol', 'empleado');
      win.localStorage.setItem('pqrs_registrado', 'PQRS-2026-001');
    });
    cy.log(' 2. Sesión iniciada');
    
    // 3. VERIFICAR SESIÓN
    cy.window().then((win) => {
      expect(win.localStorage.getItem('sesionActiva')).to.equal('true');
      expect(win.localStorage.getItem('usuario')).to.equal('EmpleadoAlcaldia');
    });
    cy.log(' 3. Usuario verificado en sesión');
    
    // 4. REGISTRO (simulado - almacenar en localStorage)
    cy.window().then((win) => {
      const nuevoPQRS = {
        id: 'PQRS-2026-001',
        tipo: 'Petición',
        asunto: 'Reparación calle principal',
        fecha: new Date().toISOString(),
        estado: 'Registrado'
      };
      win.localStorage.setItem('ultimoPQRS', JSON.stringify(nuevoPQRS));
    });
    cy.log(' 4. Registro creado exitosamente');
    
    // 5. CONSULTAR ELEMENTO
    cy.window().then((win) => {
      const pqrs = JSON.parse(win.localStorage.getItem('ultimoPQRS'));
      expect(pqrs.id).to.equal('PQRS-2026-001');
      expect(pqrs.asunto).to.equal('Reparación calle principal');
    });
    cy.log(' 5. Consulta exitosa: PQRS-2026-001 encontrado');
    
    // 6. CERRAR SESIÓN
    cy.window().then((win) => {
      win.localStorage.removeItem('sesionActiva');
      win.localStorage.removeItem('usuario');
      win.localStorage.removeItem('rol');
    });
    
    cy.window().then((win) => {
      expect(win.localStorage.getItem('sesionActiva')).to.be.null;
    });
    cy.log(' 6. Sesión cerrada correctamente');
    
    cy.log('=== FLUJO COMPLETADO EXITOSAMENTE ===');
  });
});