<template>
  <div id="app">

    <div class="favorites-page">


      <header class="header">

        <button
            class="menu-btn"
            :class="{ active: isMenuOpen }"
            @click="toggleMenu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <div class="header-content">
          <h1>Прогноз погоды на 3 дня</h1>
        </div>

      </header>


      <div v-if="errorMessage" class="error">
        {{ errorMessage }}
      </div>


      <div class="menu" :class="{ active: isMenuOpen }">

        <nav>
          <ul>
            <li>
              <router-link to="/" @click="closeMenu">
                Главная
              </router-link>
            </li>

            <li>
              <router-link to="/favorites" @click="closeMenu">
                Избранное
              </router-link>
            </li>

            <li>
              <router-link to="/fiveday" @click="closeMenu">
                Прогноз на 3 дня
              </router-link>
            </li>
          </ul>
        </nav>

      </div>


      <div
          v-if="weatherData"
          class="main-card"
      >

        <div class="main-left">


          <h2 class="main-city">
            {{ weatherData.location.name }}
            <span>{{ weatherData.location.country }}</span>
          </h2>


          <div class="main-temp">
            {{ Math.round(weatherData.current.temp_c) }}°C
          </div>

          <p class="main-description">
            {{ weatherData.current.condition.text }}
          </p>

        </div>

        <div class="main-right">

          <img
              :src="weatherData.current.condition.icon"
              alt=""
          >

        </div>

      </div>


      <div
          v-if="weatherData"
          class="forecast-list"
      >

        <div
            v-for="day in weatherData.forecast.forecastday.slice(0, 5)"
            :key="day.date"
            class="forecast-card"

        >


          <!-- ДЕНЬ -->
          <div class="forecast-day">

            <h3>
              {{
                new Date(day.date).toLocaleDateString(
                    'ru-RU',
                    { weekday: 'long' }
                )
              }}
            </h3>

            <span>
              {{
                new Date(day.date).toLocaleDateString(
                    'ru-RU',
                    {
                      day: 'numeric',
                      month: 'long'
                    }
                )
              }}
            </span>

          </div>

          <!-- ИКОНКА -->
          <img
              :src="day.day.condition.icon"
              class="forecast-icon"
              alt=""
          >

          <!-- ОПИСАНИЕ -->
          <div class="forecast-description">
            {{ day.day.condition.text }}
          </div>

          <!-- ТЕМПЕРАТУРА -->
          <div class="forecast-temp">

            <span class="min">
              {{ Math.round(day.day.mintemp_c) }}°
            </span>

            <span class="max">
              {{ Math.round(day.day.maxtemp_c) }}°
            </span>

          </div>

        </div>

      </div>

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
import { ref, onMounted } from 'vue'


const isMenuOpen = ref(false)

const toggleMenu = () => {
  isMenuOpen.value = !isMenuOpen.value
}

const closeMenu = () => {
  isMenuOpen.value = false
}


const weatherData = ref(null)

const errorMessage = ref('')

const loading = ref(false)


const apiKey = 'a0ca96182d4d4fc986280304262704'


const searchWeather = async () => {


  const cityName =
      localStorage.getItem('selectedCity')


  if (!cityName) {

    errorMessage.value =
        'Сначала выберите город'

    return
  }

  loading.value = true

  errorMessage.value = ''

  weatherData.value = null


  const baseUrl =
      `https://api.weatherapi.com/v1/forecast.json?key=${apiKey}&q=${cityName}&days=5&lang=ru`

  const url =
      `https://corsproxy.io/?` +
      encodeURIComponent(baseUrl)

  try {


    const response = await fetch(url)

    const data = await response.json()


    if (data.error) {

      errorMessage.value =
          data.error.message

    } else {


      weatherData.value = data
    }

  } catch (err) {

    errorMessage.value =
        'Ошибка подключения к серверу'

    console.error(err)

  } finally {

    loading.value = false
  }
}


onMounted(() => {
  searchWeather()
})
</script>

<style scoped>

.favorites-page{
  min-height: 100vh;
  background: #f4f6f8;
  padding-bottom: 40px;
}

.header{
  background: linear-gradient(
      92.7deg,
      #4cb8c4 0%,
      #3cd3ad 100%
  );

  padding: 40px 20px;
  color: white;
}

.header-content h1{
  font-size: 44px;
  text-align: center;
  font-weight: 700;
}

.error{
  text-align: center;
  margin-top: 20px;
  color: red;
  font-size: 20px;
}

/* MAIN CARD */

.main-card{
  max-width: 900px;
  margin: 40px auto;
  background: white;
  border-radius: 20px;
  padding: 40px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0 5px 20px rgba(0,0,0,0.1);
}

.main-city{
  font-size: 42px;
  margin-bottom: 20px;
}

.main-temp{
  font-size: 90px;
  font-weight: 700;
}

.main-description{
  margin-top: 20px;
  font-size: 24px;
  color: #777;
}

.main-right img{
  width: 180px;
}

/* FORECAST */

.forecast-list{
  max-width: 950px;
  margin: 30px auto;
  background: white;
  border-radius: 20px;
  padding: 20px;
  box-shadow: 0 5px 20px rgba(0,0,0,0.1);
}

.forecast-card{
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px 10px;
  border-bottom: 1px solid #eee;
}

.forecast-card:last-child{
  border-bottom: none;
}

.forecast-day{
  width: 200px;
}

.forecast-day h3{
  font-size: 30px;
  margin-bottom: 5px;
  text-transform: capitalize;
}

.forecast-day span{
  color: #999;
  font-size: 18px;
}

.forecast-icon{
  width: 70px;
}

.forecast-description{
  flex: 1;
  margin-left: 20px;
  color: #777;
  font-size: 22px;
}

.forecast-temp{
  display: flex;
  gap: 20px;
  font-size: 40px;
  font-weight: 700;
}

.min{
  color: #4cb8c4;
}

.max{
  color: #ff5b5b;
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

/* Адаптив */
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
@media screen and (max-width: 375px) {

  .header-content h1 {
    font-size: 28px;
    padding: 0 10px;
  }

  .main-card {
    margin: 15px 10px;
    padding: 20px;
    flex-direction: column;
    text-align: center;
    gap: 15px;
  }

  .main-city {
    font-size: 28px;
  }

  .main-temp {
    font-size: 54px;
  }

  .main-description {
    font-size: 16px;
  }

  .main-right img {
    width: 90px;
  }

  .forecast-list {
    margin: 15px 10px;
    padding: 10px;
  }

  .forecast-card {
    display: grid;
    grid-template-columns: 1fr;
    gap: 8px;
    text-align: center;
    padding: 15px 5px;
  }

  .forecast-day {
    width: 100%;
  }

  .forecast-day h3 {
    font-size: 22px;
  }

  .forecast-day span {
    font-size: 14px;
  }

  .forecast-icon {
    width: 50px;
    margin: 0 auto;
  }

  .forecast-description {
    margin-left: 0;
    font-size: 15px;
  }

  .forecast-temp {
    justify-content: center;
    gap: 15px;
    font-size: 28px;
  }

  .menu {
    width: 240px;
  }

  .menu-btn span {
    left: 15px;
  }
}

</style>