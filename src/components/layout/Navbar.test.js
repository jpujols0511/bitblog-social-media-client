import React from 'react';
import ReactDOM from 'react-dom';
import { MemoryRouter } from 'react-router-dom';
import { Navbar } from './Navbar';

function renderGuestNavbar() {
  const container = document.createElement('div');
  ReactDOM.render(
    <MemoryRouter>
      <Navbar authenticated={false} />
    </MemoryRouter>,
    container
  );
  return container;
}

afterEach(() => {
  document.body.innerHTML = '';
});

it('gives guests button links to home, login, and signup', () => {
  const container = renderGuestNavbar();
  const links = ['/', '/login', '/signup'].map((href) =>
    container.querySelector(`a[href="${href}"]`)
  );

  expect(links.map((link) => link.textContent)).toEqual(['Home', 'Login', 'Signup']);
  links.forEach((link) => {
    expect(link.className).toEqual(expect.stringContaining('MuiButton-root'));
    expect(link.className).not.toEqual(expect.stringContaining('MuiToolbar-root'));
  });

  ReactDOM.unmountComponentAtNode(container);
});
