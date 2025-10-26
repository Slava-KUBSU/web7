$(document).ready(function(){
    $('.slider-container').slick({
        slidesToShow: 3,
        slidesToScroll: 1,
        arrows: false,
        dots: false,
        infinite: true,
        speed: 300,
        responsive: [
            {
                breakpoint: 768,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 1
                }
            },
            {
                breakpoint: 576,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1
                }
            }
        ]
    });
    
    // Обновление пейджера
    function updatePager() {
        var currentSlide = $('.slider-container').slick('slickCurrentSlide');
        var slideCount = $('.slider-container').slick('getSlick').slideCount;
        var slidesToShow = $('.slider-container').slick('slickGetOption', 'slidesToShow');
        var totalPages = Math.ceil(slideCount / slidesToShow);
        var currentPage = Math.floor(currentSlide / slidesToShow) + 1;
        
        $('#current-page').text(currentPage);
        $('#total-pages').text(totalPages);
    }
    
    // Инициализация пейджера
    updatePager();
    
    // Обработчики для стрелок
    $('.prev-arrow').click(function(){
        $('.slider-container').slick('slickPrev');
    });
    
    $('.next-arrow').click(function(){
        $('.slider-container').slick('slickNext');
    });
    
    // Обновление пейджера при изменении слайда
    $('.slider-container').on('afterChange', function(event, slick, currentSlide){
        updatePager();
    });
    
    // Обновление пейджера при изменении размера окна
    $(window).on('resize', function(){
        setTimeout(updatePager, 100);
    });
});