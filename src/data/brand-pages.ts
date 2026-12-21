export type BrandSlug = "samsung" | "lg" | "roku" | "android-tv";
export type SiteLanguage = "es" | "en";
export interface BrandSection { heading: string; body: string; }
export interface BrandFaq { question: string; answer: string; }
export interface BrandPageContent {
  name: string; title: string; description: string; h1: string; lead: string;
  introHeading: string; intro: string; sections: BrandSection[];
  faqHeading: string; faqs: BrandFaq[];
}

const pages: Record<BrandSlug, Record<SiteLanguage, BrandPageContent>> = {
  samsung: {
    es: {
      name: "Samsung", title: "Control remoto Samsung desde el celular | TV Remote",
      description: "Usa tu celular como control remoto para Samsung Smart TV. Conoce TV Remote Control Universal, revisa cómo empezar y consulta consejos de conexión.",
      h1: "Control remoto Samsung desde el celular",
      lead: "Convierte tu teléfono en una alternativa práctica para manejar tu Samsung Smart TV con TV Remote Control Universal.",
      introHeading: "Controla tu Samsung Smart TV desde una sola aplicación",
      intro: "Cuando el mando no está a la mano, el teléfono puede convertirse en una forma cómoda de controlar el televisor. TV Remote Control Universal reúne opciones de control para televisores compatibles de distintas marcas, incluido Samsung.",
      sections: [
        { heading: "Cómo empezar a controlar tu televisor Samsung", body: "Instala TV Remote Control Universal, abre la aplicación y selecciona Samsung entre las plataformas disponibles. Después, sigue las instrucciones que aparecen en pantalla para localizar y configurar tu televisor. La disponibilidad puede variar según el modelo y la configuración del equipo." },
        { heading: "Una solución útil cuando pierdes el mando", body: "Si el control original se extravió, dejó de responder o simplemente quieres tener otra opción a mano, puedes utilizar tu teléfono como alternativa. La aplicación está pensada para reunir en un mismo lugar el control de televisores compatibles." },
        { heading: "Consejos antes de conectar", body: "Comprueba que tu televisor esté encendido, mantén el teléfono cerca y revisa los permisos o requisitos que indique la aplicación durante la configuración. Si el televisor no aparece, consulta las indicaciones de la app y la guía de solución de problemas." }
      ],
      faqHeading: "Preguntas frecuentes sobre el control remoto Samsung",
      faqs: [
        { question: "¿Puedo usar mi celular como control remoto Samsung?", answer: "Sí. TV Remote Control Universal ofrece control desde el teléfono para televisores Samsung compatibles. Abre la aplicación, selecciona la marca y sigue el proceso guiado." },
        { question: "¿La aplicación funciona con todos los televisores Samsung?", answer: "La compatibilidad depende del modelo y de sus características. Consulta las indicaciones de la aplicación para comprobar si tu televisor puede conectarse." },
        { question: "¿Qué hago si mi Samsung no aparece en la aplicación?", answer: "Verifica que el televisor esté encendido, revisa los requisitos de conexión mostrados por la app y vuelve a ejecutar la búsqueda. También puedes consultar nuestra sección de soporte." }
      ]
    },
    en: {
      name: "Samsung", title: "Samsung TV Remote App for Your Phone | TV Remote",
      description: "Use your phone as a remote for a compatible Samsung Smart TV. Explore TV Remote Control Universal, setup guidance and connection tips.",
      h1: "Samsung TV remote app for your phone",
      lead: "Turn your phone into a practical way to control a compatible Samsung Smart TV with TV Remote Control Universal.",
      introHeading: "Control your Samsung Smart TV with one app",
      intro: "When your original remote is out of reach, your phone can be a convenient alternative. TV Remote Control Universal brings remote-control options for compatible TVs from several brands, including Samsung.",
      sections: [
        { heading: "How to get started with your Samsung TV", body: "Install TV Remote Control Universal, open the app and choose Samsung from the available platforms. Follow the on-screen instructions to find and set up your TV. Availability may vary by TV model and device settings." },
        { heading: "A helpful option when your remote is missing", body: "If your original remote is lost, unresponsive or you simply want another option nearby, your phone can help. The app is designed to bring control for compatible televisions together in one place." },
        { heading: "Before connecting", body: "Make sure your TV is on, keep your phone nearby and review any permissions or requirements shown by the app during setup. If your TV does not appear, follow the app's guidance and check the troubleshooting resources." }
      ],
      faqHeading: "Samsung remote app FAQs",
      faqs: [
        { question: "Can I use my phone as a Samsung TV remote?", answer: "Yes. TV Remote Control Universal provides phone-based control for compatible Samsung TVs. Open the app, select the brand and follow the guided setup." },
        { question: "Does the app work with every Samsung TV?", answer: "Compatibility depends on the TV model and its capabilities. Use the instructions in the app to check whether your TV can connect." },
        { question: "What should I do if my Samsung TV is not listed?", answer: "Make sure the TV is on, review the connection requirements shown in the app and run the search again. You can also visit the support section." }
      ]
    }
  },
  lg: {
    es: {
      name: "LG", title: "Control remoto LG desde el celular | TV Remote",
      description: "Controla tu LG Smart TV desde el celular con TV Remote Control Universal. Consulta cómo comenzar, comprobar compatibilidad y resolver problemas comunes.",
      h1: "Control remoto LG desde el celular",
      lead: "Utiliza tu teléfono como una alternativa cómoda al mando de tu LG Smart TV compatible.",
      introHeading: "Una alternativa móvil para tu televisor LG",
      intro: "Si buscas una forma adicional de manejar tu televisor LG, TV Remote Control Universal te permite utilizar el teléfono como control para modelos compatibles. La misma aplicación también reúne opciones para otras plataformas de televisión.",
      sections: [
        { heading: "Cómo configurar el control remoto para LG", body: "Descarga y abre TV Remote Control Universal, elige LG en la selección de marcas y completa los pasos que muestra la aplicación. La guía en pantalla te ayudará a identificar el televisor y finalizar la configuración disponible para tu modelo." },
        { heading: "Qué hacer si no encuentras el mando LG", body: "Cuando el mando físico se pierde o deja de funcionar, una aplicación móvil puede servir como alternativa. Mantén la app instalada para tener a mano otra forma de interactuar con tu televisor compatible." },
        { heading: "Si tu televisor LG no se conecta", body: "Revisa que el televisor esté encendido y sigue las condiciones de conexión que indique la aplicación. Comprueba también que no haya avisos pendientes en la pantalla del televisor y vuelve a intentar el proceso guiado." }
      ],
      faqHeading: "Preguntas frecuentes sobre LG",
      faqs: [
        { question: "¿Puedo controlar mi LG Smart TV con el celular?", answer: "TV Remote Control Universal permite controlar modelos LG compatibles desde el teléfono. Selecciona LG en la aplicación y sigue las instrucciones." },
        { question: "¿Necesito conocer el modelo exacto de mi LG?", answer: "No siempre. Comienza el proceso desde la aplicación y utiliza la información del modelo si la configuración la solicita para verificar compatibilidad." },
        { question: "¿Por qué mi LG no aparece?", answer: "Comprueba que el televisor esté encendido y revisa los requisitos de conexión y permisos de la aplicación. Si el problema continúa, utiliza la página de soporte." }
      ]
    },
    en: {
      name: "LG", title: "LG TV Remote App for Your Phone | TV Remote",
      description: "Control a compatible LG Smart TV from your phone with TV Remote Control Universal. Learn how to get started and troubleshoot common setup issues.",
      h1: "LG TV remote app for your phone",
      lead: "Use your phone as a convenient alternative to the remote for a compatible LG Smart TV.",
      introHeading: "A mobile remote option for your LG TV",
      intro: "When you need another way to control your LG television, TV Remote Control Universal lets you use your phone with compatible models. The same app also brings together remote options for other TV platforms.",
      sections: [
        { heading: "How to set up the LG remote app", body: "Download and open TV Remote Control Universal, choose LG from the brand selector and complete the steps shown in the app. The on-screen guide helps you identify your TV and finish the setup available for your model." },
        { heading: "When you cannot find your LG remote", body: "If your physical remote is missing or no longer works, a mobile app can provide another option. Keep the app installed so you have a convenient way to interact with a compatible TV." },
        { heading: "When your LG TV will not connect", body: "Make sure the TV is on and follow the connection requirements displayed in the app. Check for any prompts on the television screen, then try the guided setup again." }
      ],
      faqHeading: "LG remote app FAQs",
      faqs: [
        { question: "Can I control my LG Smart TV with my phone?", answer: "TV Remote Control Universal supports phone-based control for compatible LG models. Select LG in the app and follow the instructions." },
        { question: "Do I need to know my exact LG model?", answer: "Not always. Start the setup in the app and use your model information if the setup asks for it to check compatibility." },
        { question: "Why is my LG TV not showing up?", answer: "Make sure the TV is on and review the connection requirements and app permissions. If the issue continues, visit the support page." }
      ]
    }
  },
  roku: {
    es: {
      name: "Roku", title: "Control remoto Roku desde el celular | TV Remote",
      description: "Usa tu teléfono como control remoto para dispositivos Roku compatibles. Descubre cómo empezar con TV Remote Control Universal y revisa consejos de configuración.",
      h1: "Control remoto Roku desde el celular",
      lead: "Ten una alternativa móvil para manejar tu Roku TV o dispositivo Roku compatible desde una misma aplicación.",
      introHeading: "Maneja tu Roku con TV Remote Control Universal",
      intro: "Perder el mando puede interrumpir una película o dificultar la navegación. TV Remote Control Universal ofrece una opción desde el teléfono para dispositivos Roku compatibles y también permite acceder a otras plataformas compatibles desde la misma app.",
      sections: [
        { heading: "Cómo comenzar con Roku", body: "Abre TV Remote Control Universal, selecciona Roku y sigue las instrucciones que aparecen en la aplicación. Completa los pasos de detección o configuración que correspondan a tu equipo y confirma que la conexión haya quedado establecida." },
        { heading: "Roku TV y reproductores Roku", body: "Roku está disponible en televisores con Roku TV y en reproductores de streaming independientes. La compatibilidad puede depender del tipo de dispositivo y del modelo, por eso es importante seguir el proceso de selección que ofrece la aplicación." },
        { heading: "Soluciones cuando Roku no aparece", body: "Comprueba que el dispositivo esté encendido y listo para conectarse. Revisa las instrucciones de la app, vuelve a iniciar la búsqueda y consulta soporte si el dispositivo sigue sin aparecer." }
      ],
      faqHeading: "Preguntas frecuentes sobre Roku",
      faqs: [
        { question: "¿Puedo usar mi teléfono como control remoto Roku?", answer: "Sí, TV Remote Control Universal ofrece control desde el teléfono para dispositivos Roku compatibles. Selecciona Roku en la aplicación y sigue los pasos indicados." },
        { question: "¿Funciona con Roku TV y con reproductores Roku?", answer: "La aplicación contempla equipos Roku compatibles. La disponibilidad de funciones puede variar según el modelo y el tipo de dispositivo." },
        { question: "¿Qué hago si mi Roku no aparece?", answer: "Asegúrate de que esté encendido y revisa las indicaciones de conexión de la aplicación. Después, vuelve a ejecutar el proceso de búsqueda." }
      ]
    },
    en: {
      name: "Roku", title: "Roku Remote App for Your Phone | TV Remote",
      description: "Use your phone as a remote for compatible Roku devices. Get started with TV Remote Control Universal and find practical setup tips.",
      h1: "Roku remote app for your phone",
      lead: "Keep a mobile remote option for your compatible Roku TV or Roku streaming device in one convenient app.",
      introHeading: "Control compatible Roku devices with TV Remote Control Universal",
      intro: "A missing remote can interrupt a movie or make navigation difficult. TV Remote Control Universal offers phone-based control for compatible Roku devices and access to other supported TV platforms in the same app.",
      sections: [
        { heading: "How to get started with Roku", body: "Open TV Remote Control Universal, select Roku and follow the instructions shown in the app. Complete the discovery or setup steps for your device and confirm that the connection is ready." },
        { heading: "Roku TV and Roku streaming players", body: "Roku is available on Roku TV sets as well as standalone streaming players. Compatibility may depend on the device type and model, so use the device selection process in the app." },
        { heading: "When your Roku device does not appear", body: "Make sure the device is powered on and ready to connect. Review the app instructions, run the search again and visit support if the device still does not appear." }
      ],
      faqHeading: "Roku remote app FAQs",
      faqs: [
        { question: "Can I use my phone as a Roku remote?", answer: "Yes, TV Remote Control Universal provides phone-based control for compatible Roku devices. Select Roku in the app and follow the steps." },
        { question: "Does it work with Roku TV and Roku streaming players?", answer: "The app supports compatible Roku devices. Available functions may vary by model and device type." },
        { question: "What should I do if my Roku device is not listed?", answer: "Make sure it is on and review the connection instructions in the app. Then run the discovery process again." }
      ]
    }
  },
  "android-tv": {
    es: {
      name: "Android TV", title: "Control remoto Android TV desde el celular | TV Remote",
      description: "Controla dispositivos Android TV compatibles desde tu teléfono con TV Remote Control Universal. Aprende cómo empezar y encuentra ayuda de configuración.",
      h1: "Control remoto Android TV desde el celular",
      lead: "Utiliza TV Remote Control Universal para manejar dispositivos Android TV compatibles desde tu teléfono.",
      introHeading: "Una aplicación para controlar Android TV y otras plataformas",
      intro: "El teléfono puede ser una alternativa útil cuando el control original no está disponible. Con TV Remote Control Universal puedes seleccionar Android TV y seguir el proceso de configuración para los dispositivos compatibles.",
      sections: [
        { heading: "Cómo configurar el control para Android TV", body: "Instala y abre la aplicación, elige Android TV en la lista de plataformas y sigue las indicaciones que aparecen en pantalla. Completa los pasos para tu dispositivo y utiliza las opciones disponibles en la interfaz del control." },
        { heading: "Controla tu televisor desde el teléfono", body: "Una vez configurado un dispositivo compatible, el teléfono se convierte en una alternativa al mando físico para las funciones disponibles en la aplicación. También puedes utilizar la misma app con otras marcas compatibles." },
        { heading: "Ayuda si Android TV no aparece", body: "Verifica que el televisor o dispositivo esté encendido, revisa las condiciones de conexión indicadas por la aplicación y vuelve a iniciar el proceso. Si el problema persiste, consulta soporte." }
      ],
      faqHeading: "Preguntas frecuentes sobre Android TV",
      faqs: [
        { question: "¿Puedo controlar Android TV desde mi celular?", answer: "Sí, TV Remote Control Universal permite controlar dispositivos Android TV compatibles desde el teléfono. Selecciona Android TV y sigue la configuración." },
        { question: "¿La aplicación sirve únicamente para Android TV?", answer: "No. La aplicación también ofrece compatibilidad con televisores y dispositivos compatibles de Samsung, LG y Roku." },
        { question: "¿Qué hago si mi Android TV no se conecta?", answer: "Comprueba que el dispositivo esté encendido, sigue los requisitos de conexión que muestra la app y vuelve a ejecutar la configuración." }
      ]
    },
    en: {
      name: "Android TV", title: "Android TV Remote App for Your Phone | TV Remote",
      description: "Control compatible Android TV devices from your phone with TV Remote Control Universal. Learn how to get started and find setup help.",
      h1: "Android TV remote app for your phone",
      lead: "Use TV Remote Control Universal to control compatible Android TV devices from your phone.",
      introHeading: "One app for Android TV and other supported platforms",
      intro: "Your phone can be a useful alternative when your original remote is unavailable. With TV Remote Control Universal, select Android TV and follow the setup process for compatible devices.",
      sections: [
        { heading: "How to set up the Android TV remote", body: "Install and open the app, choose Android TV from the platform list and follow the on-screen instructions. Complete the steps for your device and use the controls available in the app." },
        { heading: "Control your TV from your phone", body: "Once a compatible device is set up, your phone becomes an alternative to the physical remote for the functions available in the app. You can also use the same app with other supported brands." },
        { heading: "When Android TV does not appear", body: "Make sure the TV or streaming device is powered on, review the connection requirements shown in the app and start the process again. Visit support if the issue continues." }
      ],
      faqHeading: "Android TV remote app FAQs",
      faqs: [
        { question: "Can I control Android TV from my phone?", answer: "Yes, TV Remote Control Universal supports phone-based control for compatible Android TV devices. Select Android TV and follow the setup steps." },
        { question: "Does the app only work with Android TV?", answer: "No. The app also supports compatible Samsung, LG and Roku televisions or devices." },
        { question: "What should I do if my Android TV will not connect?", answer: "Make sure the device is powered on, follow the connection requirements shown in the app and run setup again." }
      ]
    }
  }
};

export function getBrandContent(brand: BrandSlug, lang: SiteLanguage): BrandPageContent {
  return pages[brand][lang];
}

export const brandSlugs: BrandSlug[] = ["samsung", "lg", "roku", "android-tv"];
