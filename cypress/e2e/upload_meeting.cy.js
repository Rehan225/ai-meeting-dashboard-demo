describe('Upload Meeting & AI Processing Flow', () => {
  it('uploads an audio meeting, shows progress, and processes it in the archive', () => {
    cy.viewport(1440, 900);
    cy.visit('/');

    // Navigate to Upload Meeting page via desktop sidebar
    cy.contains('aside button', 'Upload Meeting').click();
    cy.contains('h2', 'Upload New Meeting').should('be.visible');

    // Submit button should be disabled before file and title are provided
    cy.contains('button[type="submit"]', 'Analyze & Generate Summary').should('be.disabled');

    // Attach a mock MP3 file to the hidden file input
    cy.get('input[type="file"]').selectFile(
      {
        contents: Cypress.Buffer.from('mock-mp3-audio-payload'),
        fileName: 'sprint_retrospective.mp3',
        mimeType: 'audio/mpeg',
      },
      { force: true }
    );

    // Title auto-populates from filename ("sprint retrospective"); update title & description
    cy.get('#title')
      .should('have.value', 'sprint retrospective')
      .clear()
      .type('Sprint 14 Retrospective');

    cy.get('#desc').type('Discussed release velocity, Kafka stability, and UI polish.');

    // Submit the upload form
    cy.contains('button[type="submit"]', 'Analyze & Generate Summary')
      .should('not.be.disabled')
      .click();

    // Verify simulated upload progress state appears
    cy.contains('h3', 'Processing Meeting').should('be.visible');
    cy.contains('% Complete').should('be.visible');

    // Wait for upload simulation to reach 100% and show success view
    cy.contains('h3', 'Meeting Uploaded Successfully!', { timeout: 10000 }).should('be.visible');
    cy.contains('Go to Meetings').click();

    // Verify the meeting appears in Meeting Archives as Pending, then becomes Processed (~6s)
    cy.contains('h2', 'Meeting Archives').should('be.visible');
    cy.contains('div.glass-panel', 'Sprint 14 Retrospective')
      .should('be.visible')
      .within(() => {
        cy.contains('Pending').should('be.visible');
        cy.contains('Processed', { timeout: 12000 }).should('be.visible');
      });
  });
});
