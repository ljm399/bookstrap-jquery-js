$(function() {
  var curImg = 'none'
  // 1.准备数据
  var banners = [
    {
      id:0,
      bigUrl: './img/lunbo01.webp',
      smUrl: './img/smPic1.jpg'
    },
    {
      id:1,
      bigUrl: './img/lunbo03.webp',
      smUrl: './img/smPic02.jpg'
    },
    {
      id:2,
      bigUrl: './img/lunbo04.webp',
      smUrl: './img/smPic03.jpg'
    },
    {
      id:3,
      bigUrl: './img/lunbo05.webp',
      smUrl: './img/smPic04.jpg'
    },
  ]

  // 优化性能:节流(间隔时间别太长,否则图片可能不会切换)
  $(window).on('resize', hythrottle(function() {
    console.log('resize')
    var WDWidth = $(this).outerWidth();
    var isBigWidth = WDWidth > 768;

    // 优化性能: 如果当前图片类型和窗口宽度一致，则不重新渲染
    if(isBigWidth && curImg === 'sm') {
      renderBanner(banners, isBigWidth);
    } else if(!isBigWidth && curImg === 'big') {
      renderBanner(banners, isBigWidth);
    } else if(curImg === 'none') {
      renderBanner(banners, isBigWidth);
    }
  }, 200))

  // 每次resize都重新渲染轮播图
  $(window).trigger('resize');

  function renderBanner(banners = [], isBigWidth=true) {
    // 清空之前那个轮播图计时器
    $('.carousel').carousel('pause');
    curImg = isBigWidth ? 'big' : 'sm';
    var bannerhtmlString = '';
    banners.forEach(function(item, index) {
      bannerhtmlString += `
        <div class="carousel-item ${index === 0 ? 'active' : ''}" data-id="${item.id}">
          <img src="${curImg === 'big' ? item.bigUrl : item.smUrl}" class="d-block w-100" alt="...">
        </div>
      `
    })

    // 清空轮播图，再重新渲染(empty作用)
    $('.carousel-inner').empty().append(bannerhtmlString);

    // $('.carousel').carousel('cycle');
  }
})