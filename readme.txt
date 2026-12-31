bg: #0d1117
primary: rgb(240, 246, 252)
secondary: rgb(145, 152, 161)
button background-color: rgb(33, 40, 48)
border button rgb(61, 68, 77)

hover li #1e232a

li:active #22272f


button icon 32x32 y svg 16x16
border: 1px solid rgb(61, 68, 77) #3d444d
color button  #9198a1 rgb(145, 152, 161)
button font-size: .875rem;
border-radius: .375rem
gap: .5rem entre botones
align-content: flex-start;
display: flex
align-items: center;


https://open.spotifycdn.com/cdn/images/equaliser-animated-green.f5eb96f2.gif

https://open.spotifycdn.com/cdn/images/equaliser-green.f8937a92.svg
<svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="
  M3.99902 14H5.99902V0H3.99902V14Z
  M-0.000976562 14H1.99902V4H-0.000976562V14Z
  M12 7V14H14V7H12Z
  M8.00002 14H10V10H8.00002V14Z" fill="#1DB954"/>
</svg>

<div style="display: inline-flex;align-items: end;gap: .094rem;">
    <div style="width: 2px;height:7px;background: green;"></div>
    <div style="width: 2px;height:4px;background: green;"></div>
    <div style="width: 2px;height:14px;background: green;"></div>
    <div style="width: 2px;height:10px;background: green;"></div>
</div>

        <!-- Player -->
        <section class="player">

            <!-- Backward button -->
            <button id="backward-button" class="button-icon" type="button" title="Anterior">
                <!-- Backward-step icon -->
                <!-- <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" class="icon-medium">
                    <path fill="currentColor"
                        d="M144 96C152.8 96 160 103.2 160 112L160 293.2L170 286.6L450 102.6C462.3 94.5 478 93.8 491 100.8C504 107.8 512 121.3 512 136L512 504C512 518.7 503.9 532.2 491 539.2C478.1 546.2 462.3 545.5 450 537.4L170 353.4L160 346.8L160 528C160 536.8 152.8 544 144 544C135.2 544 128 536.8 128 528L128 112C128 103.2 135.2 96 144 96zM467.6 129.3L187.6 313.3L177.4 320L187.6 326.7L467.6 510.7C470.1 512.3 473.2 512.5 475.8 511.1C478.4 509.7 480 507 480 504.1L480 136.1C480 133.2 478.4 130.5 475.8 129.1C473.2 127.7 470.1 127.8 467.6 129.5z" />
                </svg> -->
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" class="icon-medium">
                    <path fill="currentColor"
                        d="M491 100.8C478.1 93.8 462.3 94.5 450 102.6L192 272.1L192 128C192 110.3 177.7 96 160 96C142.3 96 128 110.3 128 128L128 512C128 529.7 142.3 544 160 544C177.7 544 192 529.7 192 512L192 367.9L450 537.5C462.3 545.6 478 546.3 491 539.3C504 532.3 512 518.8 512 504.1L512 136.1C512 121.4 503.9 107.9 491 100.9z" />
                </svg>
            </button>

            <!-- Forward button -->
            <button id="forward-button" class="button-icon" type="button" title="Siguiente">
                <!-- Forward-step icon-->
                <!-- <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" class="icon-medium">
                    <path fill="currentColor"
                        d="M496 96C487.2 96 480 103.2 480 112L480 293.2L470 286.6L190 102.6C177.7 94.5 162 93.8 149 100.8C136 107.8 128 121.3 128 136L128 504C128 518.7 136.1 532.2 149 539.2C161.9 546.2 177.7 545.5 190 537.4L470 353.4L480 346.8L480 528C480 536.8 487.2 544 496 544C504.8 544 512 536.8 512 528L512 112C512 103.2 504.8 96 496 96zM172.4 129.3L452.4 313.3L462.6 320L452.4 326.7L172.4 510.7C169.9 512.3 166.8 512.5 164.2 511.1C161.6 509.7 160 507 160 504.1L160 136C160 133.1 161.6 130.4 164.2 129C166.8 127.6 169.9 127.7 172.4 129.4z" />
                </svg> -->
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" class="icon-medium">
                    <path fill="currentColor"
                        d="M149 100.8C161.9 93.8 177.7 94.5 190 102.6L448 272.1L448 128C448 110.3 462.3 96 480 96C497.7 96 512 110.3 512 128L512 512C512 529.7 497.7 544 480 544C462.3 544 448 529.7 448 512L448 367.9L190 537.5C177.7 545.6 162 546.3 149 539.3C136 532.3 128 518.7 128 504L128 136C128 121.3 136.1 107.8 149 100.8z" />
                </svg>
            </button>

            <!-- Progress control -->
            <div class="progress-control">
                <!-- Play/pause button -->
                <button id="play-button" class="button-icon" type="button" title="Reproducir" aria-label="Reproducir"
                    aria-pressed="false" data-playing="false">
                    <!-- Play icon -->
                    <!-- <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" class="icon-medium play-icon">
                        <path fill="currentColor"
                            d="M147.6 101.6C135.5 108.8 128 121.9 128 136L128 504C128 518.1 135.5 531.2 147.6 538.4C159.7 545.6 174.8 545.9 187.2 539.1L523.2 355.1C536 348.1 544 334.6 544 320C544 305.4 536 291.9 523.2 284.9L187.2 100.9C174.8 94.1 159.8 94.4 147.6 101.6zM171.8 129L507.8 313C510.4 314.4 512 317.1 512 320C512 322.9 510.4 325.6 507.8 327L171.8 511C169.3 512.4 166.3 512.3 163.9 510.9C161.5 509.5 160 506.8 160 504L160 136C160 133.2 161.5 130.6 163.9 129.1C166.3 127.6 169.3 127.6 171.8 129z" />
                    </svg> -->
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" class="icon-medium play-icon">
                        <path fill="currentColor"
                            d="M187.2 100.9C174.8 94.1 159.8 94.4 147.6 101.6C135.4 108.8 128 121.9 128 136L128 504C128 518.1 135.5 531.2 147.6 538.4C159.7 545.6 174.8 545.9 187.2 539.1L523.2 355.1C536 348.1 544 334.6 544 320C544 305.4 536 291.9 523.2 284.9L187.2 100.9z" />
                    </svg>
                    <!-- Pause icon -->
                    <!-- <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" class="icon-medium pause-icon d-none">
                        <path fill="currentColor"
                            d="M176 128C167.2 128 160 135.2 160 144L160 496C160 504.8 167.2 512 176 512L240 512C248.8 512 256 504.8 256 496L256 144C256 135.2 248.8 128 240 128L176 128zM128 144C128 117.5 149.5 96 176 96L240 96C266.5 96 288 117.5 288 144L288 496C288 522.5 266.5 544 240 544L176 544C149.5 544 128 522.5 128 496L128 144zM400 128C391.2 128 384 135.2 384 144L384 496C384 504.8 391.2 512 400 512L464 512C472.8 512 480 504.8 480 496L480 144C480 135.2 472.8 128 464 128L400 128zM352 144C352 117.5 373.5 96 400 96L464 96C490.5 96 512 117.5 512 144L512 496C512 522.5 490.5 544 464 544L400 544C373.5 544 352 522.5 352 496L352 144z" />
                    </svg> -->
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" class="icon-medium pause-icon d-none">
                        <path fill="currentColor"
                            d="M176 96C149.5 96 128 117.5 128 144L128 496C128 522.5 149.5 544 176 544L240 544C266.5 544 288 522.5 288 496L288 144C288 117.5 266.5 96 240 96L176 96zM400 96C373.5 96 352 117.5 352 144L352 496C352 522.5 373.5 544 400 544L464 544C490.5 544 512 522.5 512 496L512 144C512 117.5 490.5 96 464 96L400 96z" />
                    </svg>
                </button>
                <!-- Progress slider control -->
                <input id="audio-progress-slider" class="slider" type="range" min="0" value="0" step=".01">
            </div>

            <!-- Audio progress time -->
            <div class="audio-progress-time">
                <span id="audio-remaining-time">-0:00</span>
                <!-- <span id="audio-current-time">-04:24</span> -->
                <!-- <span id="audio-duration">0:00</span> -->
            </div>

            <!-- Volume control -->
            <div class="volume-control">
                <!-- Volume button -->
                <button id="volume-button" class="button-icon">
                    <!-- Volume icon -->
                    <!-- <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" class="icon-medium">
                        <path fill="currentColor"
                            d="M176 384L112 384C103.2 384 96 376.8 96 368L96 272C96 263.2 103.2 256 112 256L176 256C184.5 256 192.6 252.6 198.6 246.6L316.7 128.6C317.1 128.2 317.6 128 318.1 128C319.2 128 320 128.9 320 129.9L320 510C320 511.1 319.1 511.9 318.1 511.9C317.6 511.9 317.1 511.7 316.7 511.3L198.6 393.4C192.6 387.4 184.5 384 176 384zM176 224L112 224C85.5 224 64 245.5 64 272L64 368C64 394.5 85.5 416 112 416L176 416L294.1 534.1C300.5 540.5 309.1 544 318.1 544C336.8 544 352 528.8 352 510.1L352 130C352 111.3 336.8 96.1 318.1 96.1C309.1 96.1 300.5 99.7 294.1 106L176 224zM419.2 246.4C413.9 253.5 415.3 263.5 422.4 268.8C438 280.5 448 299.1 448 320C448 340.9 438 359.5 422.4 371.2C415.3 376.5 413.9 386.5 419.2 393.6C424.5 400.7 434.5 402.1 441.6 396.8C464.9 379.3 480 351.4 480 320C480 288.6 464.9 260.7 441.6 243.2C434.5 237.9 424.5 239.3 419.2 246.4zM506.2 171.9C499.4 166.3 489.3 167.2 483.7 174C478.1 180.8 479 190.9 485.8 196.5C521.4 225.9 544 270.3 544 320C544 369.7 521.4 414.1 485.8 443.4C479 449 478 459.1 483.7 465.9C489.4 472.7 499.4 473.7 506.2 468.1C548.8 432.9 576 379.6 576 320C576 260.4 548.8 207.1 506.2 171.9z" />
                    </svg> -->
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" class="icon-medium">
                        <path fill="currentColor"
                            d="M112 416L160 416L294.1 535.2C300.5 540.9 308.7 544 317.2 544C336.4 544 352 528.4 352 509.2L352 130.8C352 111.6 336.4 96 317.2 96C308.7 96 300.5 99.1 294.1 104.8L160 224L112 224C85.5 224 64 245.5 64 272L64 368C64 394.5 85.5 416 112 416zM505.1 171C494.8 162.6 479.7 164.2 471.3 174.5C462.9 184.8 464.5 199.9 474.8 208.3C507.3 234.7 528 274.9 528 320C528 365.1 507.3 405.3 474.8 431.8C464.5 440.2 463 455.3 471.3 465.6C479.6 475.9 494.8 477.4 505.1 469.1C548.3 433.9 576 380.2 576 320.1C576 260 548.3 206.3 505.1 171.1zM444.6 245.5C434.3 237.1 419.2 238.7 410.8 249C402.4 259.3 404 274.4 414.3 282.8C425.1 291.6 432 305 432 320C432 335 425.1 348.4 414.3 357.3C404 365.7 402.5 380.8 410.8 391.1C419.1 401.4 434.3 402.9 444.6 394.6C466.1 376.9 480 350.1 480 320C480 289.9 466.1 263.1 444.5 245.5z" />
                    </svg>
                    <!-- Volume-slash icon -->
                    <!-- <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" class="icon-medium d-none">
                        <path fill="currentColor"
                            d="M59.3 36.8C53.1 30.6 42.9 30.6 36.7 36.8C30.5 43 30.5 53.2 36.7 59.4L580.7 603.4C586.9 609.6 597.1 609.6 603.3 603.4C609.5 597.2 609.5 587 603.3 580.8L352 329.5L352 129.9C352 111.2 336.8 96 318.1 96C309.1 96 300.5 99.6 294.1 105.9L211.3 188.7L59.3 36.7zM233.9 211.4L316.7 128.6C317.1 128.2 317.6 128 318.1 128C319.2 128 320 128.9 320 129.9L320 297.4L233.9 211.3zM133.5 224L112 224C85.5 224 64 245.5 64 272L64 368C64 394.5 85.5 416 112 416L176 416L294.1 534.1C300.5 540.5 309.1 544 318.1 544C336.8 544 352 528.8 352 510.1L352 442.6L320 410.6L320 510.1C320 511.2 319.1 512 318.1 512C317.6 512 317.1 511.8 316.7 511.4L198.6 393.4C192.6 387.4 184.5 384 176 384L112 384C103.2 384 96 376.8 96 368L96 272C96 263.2 103.2 256 112 256L165.5 256L133.5 224zM441.6 243.2C434.5 237.9 424.5 239.3 419.2 246.4C413.9 253.5 415.3 263.5 422.4 268.8C438 280.5 448 299.1 448 320C448 330.9 445.3 341.1 440.5 350L463.8 373.3C474 358.1 480 339.7 480 320C480 288.6 464.9 260.7 441.6 243.2zM576 320C576 260.4 548.8 207.1 506.2 171.9C499.4 166.3 489.3 167.2 483.7 174C478.1 180.8 479 190.9 485.8 196.5C521.4 225.9 544 270.3 544 319.9C544 357.3 531.2 391.7 509.6 419L532.4 441.8C559.6 408.7 576 366.3 576 320z" />
                    </svg> -->
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" class="icon-medium d-none">
                        <path fill="currentColor"
                            d="M73 39.1C63.6 29.7 48.4 29.7 39.1 39.1C29.8 48.5 29.7 63.7 39 73.1L567 601.1C576.4 610.5 591.6 610.5 600.9 601.1C610.2 591.7 610.3 576.5 600.9 567.2L351.9 318.2L351.9 130.9C351.9 111.7 336.3 96.1 317.1 96.1C308.6 96.1 300.4 99.2 294 104.9L211.8 178L73 39.1zM122.2 224L112 224C85.5 224 64 245.5 64 272L64 368C64 394.5 85.5 416 112 416L160 416L294.1 535.2C300.5 540.9 308.7 544 317.2 544C336.4 544 352 528.4 352 509.2L352 453.8L122.2 224zM471.3 174.4C462.9 184.7 464.5 199.8 474.8 208.2C507.3 234.6 528 274.9 528 320C528 353 516.9 383.4 498.2 407.7L532.4 441.9C559.6 408.8 576 366.3 576 320C576 259.9 548.3 206.2 505.1 171C494.8 162.6 479.7 164.2 471.3 174.5zM428.5 338L463.8 373.3C474 358.1 480 339.7 480 320C480 289.9 466.1 263.1 444.5 245.5C434.2 237.1 419.1 238.7 410.7 249C402.3 259.3 403.9 274.4 414.2 282.8C425.1 291.6 431.9 305 431.9 320.1C431.9 326.5 430.7 332.5 428.4 338.1z">
                        </path>
                    </svg>
                </button>
                <!-- Volume slider -->
                <input id="volume-slider" class="slider" type="range">
            </div>

            <!-- Menu button -->
            <button id="menu-button" class="button-icon">
                <!-- Ellipsis vertical -->
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" class="icon-medium">
                    <path fill="currentColor"
                        d="M320 208C289.1 208 264 182.9 264 152C264 121.1 289.1 96 320 96C350.9 96 376 121.1 376 152C376 182.9 350.9 208 320 208zM320 432C350.9 432 376 457.1 376 488C376 518.9 350.9 544 320 544C289.1 544 264 518.9 264 488C264 457.1 289.1 432 320 432zM376 320C376 350.9 350.9 376 320 376C289.1 376 264 350.9 264 320C264 289.1 289.1 264 320 264C350.9 264 376 289.1 376 320z" />
                </svg>
            </button>

            <!-- Menu -->
            <div id="menu">
                <!-- Download button -->
                <button id="menu-download-button" class="button" type="button" title="Descargar">
                    <!-- Download icon -->
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"
                        class="icon-medium menu-download-icon">
                        <path fill="currentColor"
                            d="M352 96C352 78.3 337.7 64 320 64C302.3 64 288 78.3 288 96L288 306.7L246.6 265.3C234.1 252.8 213.8 252.8 201.3 265.3C188.8 277.8 188.8 298.1 201.3 310.6L297.3 406.6C309.8 419.1 330.1 419.1 342.6 406.6L438.6 310.6C451.1 298.1 451.1 277.8 438.6 265.3C426.1 252.8 405.8 252.8 393.3 265.3L352 306.7L352 96zM160 384C124.7 384 96 412.7 96 448L96 480C96 515.3 124.7 544 160 544L480 544C515.3 544 544 515.3 544 480L544 448C544 412.7 515.3 384 480 384L433.1 384L376.5 440.6C345.3 471.8 294.6 471.8 263.4 440.6L206.9 384L160 384zM464 440C477.3 440 488 450.7 488 464C488 477.3 477.3 488 464 488C450.7 488 440 477.3 440 464C440 450.7 450.7 440 464 440z" />
                    </svg> Descargar
                </button>
                <!-- Share button -->
                <button id="menu-share-button" class="button" type="button" title="Compartir">
                    <!-- Share-nodes icon -->
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" class="icon-medium menu-share-icon">
                        <path fill="currentColor"
                            d="M448 256C501 256 544 213 544 160C544 107 501 64 448 64C395 64 352 107 352 160C352 165.4 352.5 170.8 353.3 176L223.6 248.1C206.7 233.1 184.4 224 160 224C107 224 64 267 64 320C64 373 107 416 160 416C184.4 416 206.6 406.9 223.6 391.9L353.3 464C352.4 469.2 352 474.5 352 480C352 533 395 576 448 576C501 576 544 533 544 480C544 427 501 384 448 384C423.6 384 401.4 393.1 384.4 408.1L254.7 336C255.6 330.8 256 325.5 256 320C256 314.5 255.5 309.2 254.7 304L384.4 231.9C401.3 246.9 423.6 256 448 256z" />
                    </svg> Compartir
                </button>
            </div>

        </section>



<svg class="test" width="14" height="14" viewBox="0 0 14 14" xmlns="http://www.w3.org/2000/svg">
    <rect x="0" y="0" width="2" height="4" fill="crimson">
        <animate attributeName="height" values="2;14;2" dur=".7s" repeatCount="indefinite" />
        <animate attributeName="y" values="12;0;12" dur=".7s" repeatCount="indefinite" />
    </rect>
    <rect x="4" y="0" width="2" height="14" fill="crimson">
        <animate attributeName="height" values="2;14;2" dur=".5s" repeatCount="indefinite" />
        <animate attributeName="y" values="12;0;12" dur=".5s" repeatCount="indefinite" />
    </rect>
    <rect x="8" y="0" width="2" height="14" fill="crimson">
        <animate attributeName="height" values="2;14;2" dur=".8s" repeatCount="indefinite" />
        <animate attributeName="y" values="12;0;12" dur=".8s" repeatCount="indefinite" />
    </rect>
    <rect x="12" y="0" width="2" height="14" fill="crimson">
        <animate attributeName="height" values="2;14;2" dur=".6s" repeatCount="indefinite" />
        <animate attributeName="y" values="12;0;12" dur=".6s" repeatCount="indefinite" />
    </rect>
</svg><svg width="14" height="14" viewBox="0 0 14 14" xmlns="http://www.w3.org/2000/svg">
    <rect x="0" y="11" width="2" height="3" fill="crimson">
        <animate attributeName="height" values="3;12;5;14;3" dur=".7s" repeatCount="indefinite" />
        <animate attributeName="y" values="11;2;9;0;11" dur=".7s" repeatCount="indefinite" />
    </rect>
    <rect x="4" y="11" width="2" height="3" fill="crimson">
        <animate attributeName="height" values="3;12;5;14;3" dur=".7s" begin=".12s" repeatCount="indefinite" />
        <animate attributeName="y" values="11;2;9;0;11" dur=".7s" begin=".12s" repeatCount="indefinite" />
    </rect>
    <rect x="8" y="11" width="2" height="3" fill="crimson">
        <animate attributeName="height" values="3;12;5;14;3" dur=".7s" begin=".24s" repeatCount="indefinite" />
        <animate attributeName="y" values="11;2;9;0;11" dur=".7s" begin=".24s" repeatCount="indefinite" />
    </rect>
    <rect x="12" y="11" width="2" height="3" fill="crimson">
        <animate attributeName="height" values="3;12;5;14;3" dur=".7s" begin=".36s" repeatCount="indefinite" />
        <animate attributeName="y" values="11;2;9;0;11" dur=".7s" begin=".36s" repeatCount="indefinite" />
    </rect>
</svg><svg width="14" height="14" viewBox="0 0 14 14" xmlns="http://www.w3.org/2000/svg">
    <rect x="0" y="0" width="2" height="14" fill="crimson">
        <animate attributeName="height" values="14;5;10;4;14" dur=".7s" repeatCount="indefinite" />
        <animate attributeName="y" values="0;9;4;10;0" dur=".7s" repeatCount="indefinite" />
    </rect>
    <rect x="4" y="0" width="2" height="14" fill="crimson">
        <animate attributeName="height" values="14;5;10;4;14" dur=".7s" begin=".12s" repeatCount="indefinite" />
        <animate attributeName="y" values="0;9;4;10;0" dur=".7s" begin=".12s" repeatCount="indefinite" />
    </rect>
    <rect x="8" y="0" width="2" height="14" fill="crimson">
        <animate attributeName="height" values="14;5;10;4;14" dur=".7s" begin=".24s" repeatCount="indefinite" />
        <animate attributeName="y" values="0;9;4;10;0" dur=".7s" begin=".24s" repeatCount="indefinite" />
    </rect>
    <rect x="12" y="0" width="2" height="14" fill="crimson">
        <animate attributeName="height" values="14;5;10;4;14" dur=".7s" begin=".36s" repeatCount="indefinite" />
        <animate attributeName="y" values="0;9;4;10;0" dur=".7s" begin=".36s" repeatCount="indefinite" />
    </rect>
</svg>

valor inicial;
valor intermedio;
valor final