<template>
  <router-view />
  <div id="app">
    <header class="header">
      <button class="menu-btn" :class="{ active: isMenuOpen }" @click="toggleMenu">
        <span></span>
        <span></span>
        <span></span>
      </button>
      <h1 class="title">Прогноз погоды</h1>

      <form class="form" @submit.prevent="searchWeather">
        <input
            v-model="city"
            class="input"
            type="text"
            placeholder="Введите название города"
        >
        <button class="btn" type="submit" :disabled="loading">
          {{ loading ? 'Загрузка...' : 'Показать' }}
        </button>
      </form>
    </header>

    <!-- Меню -->
    <div class="menu" :class="{ active: isMenuOpen }">
      <nav>
        <ul>
          <li><router-link to="/" @click="closeMenu">Главная</router-link></li>
          <li><router-link to="/favorites" @click="closeMenu">Избранное</router-link></li>
          <li><router-link to="/fiveday" @click="closeMenu">Прогноз на 3 дня</router-link></li>
        </ul>
      </nav>
    </div>

    <!-- Основной контент с карточкой -->
    <main class="main">
      <!-- Ошибка -->
      <div v-if="errorMessage" class="card error-card">
        {{ errorMessage }}
      </div>

      <!-- Карточка погоды -->
      <div v-if="weatherData" class="card">
        <h2 class="card-city">
          {{ weatherData.location.name }}
          <span>{{ weatherData.location.country }}</span>
        </h2>

        <div class="card-weather">
          <div class="card-value">
            {{ Math.round(weatherData.current.temp_c) }}<sup>°C</sup>
          </div>
          <img
              class="card-img"
              :src="weatherData.current.condition.icon"
              alt="Weather"
          >
        </div>

        <div class="card-description">
          {{ weatherData.current.condition.text }}
        </div>
      </div>
    </main>

    <footer class="footer">
      <div class="footer-container">

        <div class="footer-left">
          <a href="https://t.me/klim_sanich16" target="_blank" class="social-icon">
            <img src="/src/assets/img/telegram.png" alt="Telegram">
          </a>
          <a href="https://github.com/Klimov17SSS/vueWeatherKURS1" target="_blank" class="social-icon">
            <img src="/src/assets/img/github.png" alt="GitHub">
          </a>
        </div>


        <div class="footer-center">
          <div class="footer-brand">
            <h3>WeatherForecast</h3>
            <a href="https://www.weatherapi.com/login.aspx">WeatherAPI</a>
          </div>
          <p class="copyright">© 2026 Климов Кирилл В.</p>
        </div>


        <div class="footer-right">
          <a href="https://vk.com/id876348784" target="_blank" class="social-icon">
            <img src="/src/assets/img/vk.png" alt="VK">
          </a>
          <a href="https://www.youtube.com/watch?v=ugio2BJOO04&list=PL0MUAHwery4qn4Y27iUxmzC-JiauX7vSL" target="_blank" class="social-icon">
            <img src="/src/assets/img/youtube.png" alt="YouTube">
          </a>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup>
import { ref } from 'vue'



const isMenuOpen = ref(false)
const city = ref('')
const weatherData = ref(null)
const errorMessage = ref('')
const loading = ref(false)

const apiKey = 'a0ca96182d4d4fc986280304262704'

const toggleMenu = () => {
  isMenuOpen.value = !isMenuOpen.value
}

const closeMenu = () => {
  isMenuOpen.value = false
}

const searchWeather = async () => {
  const cityName = city.value.trim()
  if (!cityName) {
    errorMessage.value = 'Введите название города'
    return
  }

  loading.value = true
  errorMessage.value = ''
  weatherData.value = null

  const baseUrl = `https://api.weatherapi.com/v1/forecast.json?key=${apiKey}&q=${cityName}&lang=ru`
  const url = `https://corsproxy.io/?` + encodeURIComponent(baseUrl)

  try {
    const response = await fetch(url)
    const data = await response.json()

    if (data.error) {
      errorMessage.value = data.error.message
    } else {
      weatherData.value = data
      localStorage.setItem(
          'selectedCity',
          data.location.name
      )

      // берем старые города
      const favorites =
          JSON.parse(localStorage.getItem('favorites')) || []

      // проверка чтобы не было одинаковых городов
      const cityExists = favorites.some(
          city => city.location.name === data.location.name
      )

      // если города нет — добавляем
      if (!cityExists) {

        favorites.push(data)

        // сохраняем
        localStorage.setItem(
            'favorites',
            JSON.stringify(favorites)
        )
      }
    }

  } catch (err) {
    errorMessage.value = 'Ошибка подключения к серверу'
    console.error(err)
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.footer {
  margin-top: auto;
  width: 100%;
  background: #e0f2f1;
  padding: 20px 20px;
  font-size: 14px;
  color: #2e7695;
}

.footer-container {
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 15px;
}

.footer-left, .footer-right {
  display: flex;
  gap: 8px;
}

.footer-center {
  text-align: center;
}

.footer-brand h3 {
  margin-bottom: 8px;
  font-size: 1.1rem;
  font-weight: 500;
  color: #2e7695;
}

.footer-brand p {
  margin: 4px 0 0 0;
  font-size: 0.95rem;
  color: #2e7695;
}

.copyright {
  margin-top: 8px;
  font-size: 0.9rem;
  opacity: 0.9;
}

.social-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 42px;
  height: 42px;
  transition: transform 0.2s ease;
}

.social-icon:hover {
  transform: scale(1.12);
}

.social-icon img {
  width: 38px;
  height: 38px;
}

/* Адаптив */
@media (max-width: 768px) {
  .footer-container {
    flex-direction: column;
    text-align: center;
  }
}

</style>