import View from './View';
import icons from 'url:../../img/icons.svg';

class Pagination extends View {
  _parentElement = document.querySelector('.pagination');

  addHandlerClick(handler) {
    // add eventlister to common parent element
    this._parentElement.addEventListener('click', function (e) {
      const btn = e.target.closest('.btn--inline');
      if (!btn) return;

      // '.goto' comes from data-goto inside <button>
      const goToPage = +btn.dataset.goto;

      handler(goToPage);
    });
  }

  _generateMarkup() {
    const crntPage = this._data.page;
    const numPages = Math.ceil(
      this._data.results.length / this._data.resultsPerPage
    );
    // Scenario 1: On page one and there are more pages
    if (crntPage === 1 && numPages > 1) {
      return `
        <button data-goto="${
          crntPage + 1
        }" class="btn--inline pagination__btn--next">
            <span>Page ${crntPage + 1}</span>
            <svg class="search__icon">
              <use href="${icons}#icon-arrow-right"></use>
            </svg>
        </button>`;
    }
    // Scenario 2: On Last Page
    if (crntPage === numPages && crntPage > 1) {
      return `
        <button data-goto="${
          crntPage - 1
        }" class="btn--inline pagination__btn--prev">
            <svg class="search__icon">
              <use href="${icons}#icon-arrow-left"></use>
            </svg>
            <span>Page ${crntPage - 1}</span>
        </button>`;
    }
    // Scenario 3: On a page with others before and after
    if (crntPage < numPages) {
      return `
        <button data-goto="${
          crntPage - 1
        }" class="btn--inline pagination__btn--prev">
            <svg class="search__icon">
              <use href="${icons}#icon-arrow-left"></use>
            </svg>
            <span>Page ${crntPage - 1}</span>
        </button>
        <button data-goto="${
          crntPage + 1
        }" class="btn--inline pagination__btn--next">
            <span>Page ${crntPage + 1}</span>
            <svg class="search__icon">
              <use href="${icons}#icon-arrow-right"></use>
            </svg>
        </button>`;
    }
    // Secenario 4: On page one and there are no other pages
    return '';
  }
}

export default new Pagination();
