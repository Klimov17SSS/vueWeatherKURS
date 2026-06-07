<template>
  <div id="app">
  <div class="favorites-page">
    <header class="header">
      <button class="menu-btn" :class="{ active: isMenuOpen }" @click="toggleMenu">
        <span></span>
        <span></span>
        <span></span>
      </button>

      <div class="header-content">
        <h1>Избранные города</h1>
        <p>Ваш список сохраненных городов</p>
      </div>
    </header>

    <div class="menu" :class="{ active: isMenuOpen }">
      <nav>
        <ul>
          <li><router-link to="/" @click="closeMenu">Главная</router-link></li>
          <li><router-link to="/favorites" @click="closeMenu">Избранное</router-link></li>
          <li><router-link to="/fiveday" @click="closeMenu">Прогноз на 3 дня</router-link></li>
        </ul>
      </nav>
    </div>

    <main class="main">
      <div v-if="favoriteCities.length === 0" class="empty-state">
        <p>Список избранных городов пуст</p>
      </div>

      <div v-else class="favorites-list">
        <div v-for="city in favoriteCities" :key="city.location.name" class="city-card">
          <div class="city-info">
            <div>
              <h3>{{ city.location.name }}</h3>
              <p>{{ city.location.country }}</p>
            </div>
            <img :src="city.current.condition.icon" :alt="city.description" class="weather-icon">
          </div>

          <div class="temperature">
            {{ city.current.temp_c }}<sup>°C</sup>
          </div>

          <div class="description">
            {{ city.current.condition.text }}
          </div>

          <button class="delete-btn" @click="removeCity(city.location.name)">🗑</button>
        </div>
      </div>

      <button v-if="favoriteCities.length > 0" class="clear-btn" @click="clearAll">
        Очистить список
      </button>
    </main>

  </div>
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

const toggleMenu = () => {
  isMenuOpen.value = !isMenuOpen.value
}

// Пример данных
const favoriteCities = ref(
    JSON.parse(localStorage.getItem('favorites')) || []
)

const removeCity = (cityName) => {

  favoriteCities.value =
      favoriteCities.value.filter(
          city => city.location.name !== cityName
      )

  localStorage.setItem(
      'favorites',
      JSON.stringify(favoriteCities.value)
  )
}

const clearAll = () => {
  if (confirm('Очистить весь список?')) {
    favoriteCities.value = []

    localStorage.removeItem('favorites')
  }
}
</script>

<style scoped>
.city-info p{
  color: #9ca3af;
}
.favorites-page {
  min-height: 100vh;
  background: #f8f9fa;
}

.header {
  background: linear-gradient(92.7deg, #4cb8c4 0%, #3cd3ad 100%);
  color: white;
  padding: 60px 20px 40px;
  text-align: center;

}

.header-content h1 {
  margin-bottom: 20px;
  font-family: 'Rubik';
  font-weight: 700;
  font-size: 44px;
  line-height: 1.18;
  text-align: center;
  color: #ffffff;
}

.main {
  padding: 20px;
  max-width: 800px;
  margin: 0 auto;
}

.city-card {
  background: white;
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 16px;
  display: flex;
  align-items: center;
  box-shadow: 0 4px 15px rgba(0,0,0,0.1);
  position: relative;
}

.city-info {
  display: flex;
  align-items: center;
  gap: 30px;
  flex: 1;
}

.weather-icon {
  width: 60px;
  height: 60px;
}

.temperature {
  padding: 0px 70px;
  font-size: 42px;
  font-weight: 700;
  margin: 0 20px;
  display:flex;
}

.delete-btn {
  background: none;
  padding:15px;
  border: none;
  font-size: 40px;
  color: black;
  cursor: pointer;
}

.clear-btn {
  display: block;
  margin: 30px auto;
  padding: 14px 40px;
  background: #e5464f;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 18px;
  cursor: pointer;
}

.empty-state {
  text-align: center;
  padding: 60px 20px;
  color: #666;
  font-size: 18px;
}
.description{
  color: #9ca3af;
  font-size: 20px;
  font-weight: 700;
  line-height: 1.1;
}
.menu-btn {
  width: 30px;
  height: 30px;

  cursor: pointer;
  z-index: 1000;
}
.menu-btn span:nth-of-type(1){
  top: calc(7.5% - 5px);
}
.menu-btn span:nth-of-type(2){
  top: calc(5.6% - 5px);
}
.menu-btn span:nth-of-type(3){
  top: calc(6.5% - 5px);
}
.menu-btn span{
  width: 30px;
  height: 2px;
  position: absolute;
  left:40px;
  background-color:white ;
  transition:all 0.5s;
}
.menu{
  position: fixed;
  top: 0;
  left: 0;
  width: 280px;
  height: 100vh;
  background: linear-gradient(92.7deg, #4cb8c4 0%, #3cd3ad 100%), #232323;
  transform: translateX(-100%);
  transition: transform 0.4s cubic-bezier(0.32, 0.72, 0, 1);
  padding: 80px 20px 20px;
  z-index: 100;
  color: white;
}
.menu.active{
  transform: translateX(0);
}
.menu ul{
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.menu li{
  list-style: none;
}
.menu a {
  display: flex;
  align-items: center;
  padding: 14px 20px;
  color: white;
  font-size: 18px;
  font-weight: 500;
  border-radius: 12px;
  transition: all 0.3s ease;
  text-decoration: none;
}
.menu a:hover,
.menu a.active {
  background: rgba(255, 255, 255, 0.15);
  transform: translateX(8px);
}

.menu a::before {
  margin-right: 12px;
}

.menu-btn.active span:first-of-type {
  background-color: black !important;
}
.menu-btn.active span:nth-of-type(2){
  background-color: black !important;
}
.menu-btn.active span:nth-of-type(3){
  background-color: black !important;
}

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

@media (max-width: 768px) {
  .footer-container {
    flex-direction: column;
    text-align: center;
  }
}
.main-city span {
  display: inline-block;
  vertical-align: text-top;

  padding: 3px 5px;
  background: #e5464f;
  border-radius: 6px;

  color: #fff;
  font-weight: 500;
  font-size: 12px;
  line-height: 1;
}
/* Адаптив */
@media screen and (max-width: 375px) {

  .header-content h1 {
    font-size: 28px;
  }

  .city-card {
    flex-direction: column;
    text-align: center;
    gap: 10px;
  }

  .city-info {
    flex-direction: column;
    gap: 10px;
  }

  .temperature {

    margin: 0;
    font-size: 32px;
  }

  .delete-btn {
    width: 100%;
  }

  .menu {
    width: 240px;
  }

  .menu-btn span {
    left: 15px;
  }
}

</style>