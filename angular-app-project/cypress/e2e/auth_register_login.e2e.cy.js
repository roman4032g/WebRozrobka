

describe('E2E: register, login, view items', () => {
  const mockUser = { id: 1, email: 'test@x.com', token: 'fake-jwt' };
  const mockItems = [
    { id: 1, title: 'First', description: 'First desc', image: 'i1.png', difficulty: 'beginner' },
    { id: 2, title: 'Second', description: 'Second desc', image: 'i2.png', difficulty: 'advanced' }
  ];

  beforeEach(() => {
    cy.intercept('POST', '/register', {
      statusCode: 201,
      body: mockUser
    }).as('register');

    cy.intercept('POST', '/login', {
      statusCode: 200,
      body: mockUser
    }).as('login');

    cy.intercept('GET', '/items', {
      statusCode: 200,
      body: mockItems
    }).as('getItems');

    cy.intercept('GET', '/items/1', {
      statusCode: 200,
      body: mockItems[0]
    }).as('getItem1');
  });

  it('registers, logs in, visits items and opens detail', () => {
    cy.visit('/');

    cy.visit('/register');
    cy.get('input[name="email"]').type('test@x.com');
    cy.get('input[name="password"]').type('password123');
    cy.get('button[type="submit"]').click();
    cy.wait('@register');

    cy.visit('/login');
    cy.get('input[name="email"]').type('test@x.com');
    cy.get('input[name="password"]').type('password123');
    cy.get('button[type="submit"]').click();
    cy.wait('@login');

    cy.visit('/items');
    cy.wait('@getItems');

    cy.get('.card').should('have.length', 2);

    cy.get('.card').first().within(() => {
      cy.get('a.btn').click();
    });

    cy.wait('@getItem1');

    cy.contains('First').should('exist');
  });
});
