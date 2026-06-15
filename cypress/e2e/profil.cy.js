describe('Ujian Sistem Profil Pelajar', () => {
  it('Memastikan borang maklumat pelajar berfungsi dengan betul', () => {
    cy.visit('index.html');

    cy.get('#nama').type('Akmal Rafique');
    cy.get('#program').select('Perisian');
    cy.get('#email').type('akmal@gmail.com');

    cy.contains('Papar Maklumat').click();

    cy.contains('Akmal Rafique').should('be.visible');
    cy.contains('Perisian').should('be.visible');
    cy.contains('akmal@gmail.com').should('be.visible');
  });
});