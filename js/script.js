const menuButton = document.querySelector('.menu-button');
const navigation = document.querySelector('.main-navigation');

menuButton.onclick = function() {
    navigation.classList.toggle('active');
};
