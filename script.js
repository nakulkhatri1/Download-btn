var h1 = document.querySelector("h1")
var btn = document.querySelector("button")
var inner = document.querySelector(".inner")

var x = 0
var num = 50
btn.addEventListener('click',function(){
        btn.disabled = true
        btn.style.opacity = 1
        var r = setInterval(() => {
            x++
            h1.innerHTML = x+"%"
            inner.style.width = x+"%"
            btn.innerHTML = "Downloading"
        }, num);
        setTimeout(() => {
            clearInterval(r)
            btn.innerHTML = "Downloaded"
            // btn.style.opacity = 0.5
            setTimeout(() => {
                btn.disabled = false
                inner.style.width = 0+"%"
                h1.innerHTML = 0+"%"
                btn.innerHTML = "Download"
                x=0
            }, 2000);
        }, num*100);

    
    

})



