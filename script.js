document.addEventListener('DOMContentLoaded', function () {
  const toast = document.getElementById('toast');
  let toastTimer;

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
  }

  document.querySelectorAll('.tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.tab').forEach(t => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      document.querySelectorAll('.tab-panel').forEach(panel => panel.classList.remove('active'));
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');
      document.getElementById(tab.dataset.tab).classList.add('active');
    });
  });

  const modal = document.getElementById('modal');
  const progressBar = document.getElementById('progressBar');
  const modalStatus = document.getElementById('modalStatus');
  const modalAction = document.getElementById('modalAction');
  let progressTimer;

  function openDownload() {
    modal.hidden = false;
    progressBar.style.width = '0%';
    modalStatus.textContent = 'Подготовка файла…';
    modalAction.hidden = true;
    let progress = 0;
    const steps = [
      'Проверка файла…',
      'Загрузка установщика…',
      'Почти готово…'
    ];
    clearInterval(progressTimer);
    progressTimer = setInterval(() => {
      progress += Math.floor(Math.random() * 12) + 5;
      if (progress >= 100) {
        progress = 100;
        clearInterval(progressTimer);
        modalStatus.textContent = 'Демо-сайт: реальный установщик не предоставляется.';
        modalAction.hidden = false;
      } else {
        modalStatus.textContent = steps[Math.min(steps.length - 1, Math.floor(progress / 34))];
      }
      progressBar.style.width = progress + '%';
    }, 280);
  }

  function closeModal() {
    modal.hidden = true;
    clearInterval(progressTimer);
  }

  document.getElementById('mainDownload').addEventListener('click', openDownload);
  document.querySelectorAll('[data-download]').forEach(btn => btn.addEventListener('click', openDownload));
  document.getElementById('modalClose').addEventListener('click', closeModal);
  modalAction.addEventListener('click', closeModal);
  modal.addEventListener('click', event => { if (event.target === modal) closeModal(); });
  document.addEventListener('keydown', event => { if (event.key === 'Escape') closeModal(); });

  document.getElementById('searchForm').addEventListener('submit', event => {
    event.preventDefault();
    const value = document.getElementById('searchInput').value.trim();
    showToast(value ? 'Поиск: ' + value : 'Введите название игры');
  });

  document.getElementById('shareBtn').addEventListener('click', async () => {
    const data = { title: document.title, url: location.href };
    try {
      if (navigator.share) await navigator.share(data);
      else if (navigator.clipboard) {
        await navigator.clipboard.writeText(data.url);
        showToast('Ссылка скопирована');
      } else showToast('Поделитесь ссылкой на эту страницу');
    } catch (error) {
      showToast('Поделиться: ' + location.href);
    }
  });

  document.getElementById('langBtn').addEventListener('click', () => showToast('Сейчас доступен русский язык'));
  document.getElementById('loginBtn').addEventListener('click', () => showToast('Вход не требуется для скачивания'));

});
