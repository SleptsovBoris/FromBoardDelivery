import './main.css';
import { renderAdvantages } from './components/advantages/advantages';
import { renderReviews } from './components/reviews/reviews';
import { listenContactForm } from './components/contactForm/contactForm';
import { listenCalculatorForm } from './components/hero/calculator';
import { handleBurger } from './components/header/burger';

function renderPage() {
  handleBurger();
  listenCalculatorForm();
  renderAdvantages();
  renderReviews();
  listenContactForm();
}

document.addEventListener('DOMContentLoaded', renderPage);
