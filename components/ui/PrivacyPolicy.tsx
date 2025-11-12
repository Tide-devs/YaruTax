import { ThemedText } from '@/components/themed-text'
import { ThemedView } from '@/components/themed-view'
import { ScrollView, StyleSheet } from 'react-native'

export default function PrivacyPolicy() {
  return (
    <ThemedView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <ThemedText type="title" style={styles.title}>
          Políticas de Privacidad y Términos de Uso - YaruTax
        </ThemedText>

        <ThemedText style={styles.text}>
          Bienvenido a YaruTax. Al descargar, acceder o utilizar nuestra aplicación,
          aceptas las presentes Políticas de Privacidad y Términos de Uso.
          Te recomendamos leer este documento detenidamente antes de utilizar nuestros servicios.
        </ThemedText>

        <ThemedText type="subtitle" style={styles.subtitle}>1. Información que recopilamos</ThemedText>
        <ThemedText style={styles.text}>
          • Datos personales: nombre, número de teléfono, correo electrónico, documento de identidad.{"\n"}
          • Datos de ubicación: recogemos tu ubicación en tiempo real para facilitar el emparejamiento entre conductores y pasajeros.{"\n"}
          • Datos del dispositivo: modelo, sistema operativo y dirección IP, para mejorar la seguridad y el rendimiento.{"\n"}
          • Datos de pago: cuando realizas transacciones, almacenamos de forma segura la información necesaria para procesarlas.
        </ThemedText>

        <ThemedText type="subtitle" style={styles.subtitle}>2. Uso de la información</ThemedText>
        <ThemedText style={styles.text}>
          La información recolectada se utiliza para:{"\n"}
          • Conectar pasajeros con conductores de forma eficiente.{"\n"}
          • Verificar identidad y garantizar la seguridad de la comunidad.{"\n"}
          • Procesar pagos y generar comprobantes.{"\n"}
          • Enviar notificaciones sobre viajes, promociones o actualizaciones del servicio.{"\n"}
          • Cumplir con obligaciones legales y regulatorias.
        </ThemedText>

        <ThemedText type="subtitle" style={styles.subtitle}>3. Protección y almacenamiento de datos</ThemedText>
        <ThemedText style={styles.text}>
          YaruTax implementa medidas técnicas y administrativas para proteger tus datos frente a accesos no autorizados,
          pérdida o alteración. Los datos se almacenan en servidores seguros y solo se conservan durante el tiempo necesario
          para prestar el servicio o cumplir con las normativas vigentes.
        </ThemedText>

        <ThemedText type="subtitle" style={styles.subtitle}>4. Compartición de información</ThemedText>
        <ThemedText style={styles.text}>
          No compartimos tu información personal con terceros, salvo en los siguientes casos:{"\n"}
          • Con proveedores de servicios que nos ayudan a operar la aplicación (pagos, mensajería, soporte técnico).{"\n"}
          • Cuando sea requerido por la ley o autoridades competentes.{"\n"}
          • Con tu consentimiento explícito, en caso de integraciones externas o promociones.
        </ThemedText>

        <ThemedText type="subtitle" style={styles.subtitle}>5. Derechos del usuario</ThemedText>
        <ThemedText style={styles.text}>
          Puedes acceder, corregir, actualizar o eliminar tus datos personales en cualquier momento.{"\n"}
          Si deseas eliminar tu cuenta, puedes hacerlo desde la aplicación o contactando al soporte de YaruTax.{"\n"}
          También puedes solicitar la suspensión del tratamiento de tus datos conforme a la normativa local.
        </ThemedText>

        <ThemedText type="subtitle" style={styles.subtitle}>6. Responsabilidades del usuario</ThemedText>
        <ThemedText style={styles.text}>
          • No utilizar la aplicación para fines ilegales o fraudulentos.{"\n"}
          • Respetar a otros usuarios, conductores y personal de soporte.{"\n"}
          • Proporcionar información veraz y actualizada.{"\n"}
          • Mantener la confidencialidad de tus credenciales de acceso.
        </ThemedText>

        <ThemedText type="subtitle" style={styles.subtitle}>7. Responsabilidad de YaruTax</ThemedText>
        <ThemedText style={styles.text}>
          YaruTax actúa como intermediario tecnológico entre conductores y pasajeros,
          y no asume responsabilidad por los comportamientos individuales, daños o pérdidas
          que ocurran durante un viaje. No garantizamos disponibilidad ininterrumpida del servicio.
        </ThemedText>

        <ThemedText type="subtitle" style={styles.subtitle}>8. Pagos y transacciones</ThemedText>
        <ThemedText style={styles.text}>
          Todos los pagos procesados en YaruTax son gestionados a través de plataformas seguras y certificadas.{"\n"}
          Los pasajeros autorizan los cobros correspondientes por los servicios recibidos,
          y los conductores se comprometen a cumplir con las tarifas y condiciones establecidas.
        </ThemedText>

        <ThemedText type="subtitle" style={styles.subtitle}>9. Modificaciones de los términos</ThemedText>
        <ThemedText style={styles.text}>
          Nos reservamos el derecho de modificar estas políticas y términos en cualquier momento.
          Los cambios se notificarán dentro de la aplicación o mediante correo electrónico.
          El uso continuado del servicio después de las modificaciones implica la aceptación de las mismas.
        </ThemedText>

        <ThemedText type="subtitle" style={styles.subtitle}>10. Contacto</ThemedText>
        <ThemedText style={styles.text}>
          Si tienes preguntas o solicitudes relacionadas con tus datos o el uso de la aplicación,
          puedes comunicarte con nuestro equipo de soporte al correo: soporte@yarutax.com
        </ThemedText>

        <ThemedText style={styles.text}>
          Última actualización: {new Date().toLocaleDateString()}
        </ThemedText>
      </ScrollView>
    </ThemedView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
  },
  scroll: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    textAlign: 'center',
    margin: 20,
    fontSize: 22,
  },
  subtitle: {
    fontSize: 17,
    marginTop: 10,
    marginBottom: 8,
    fontWeight: '600',
  },
  text: {
    fontSize: 15,
    lineHeight: 22,
    margin: 15,
    textAlign: 'justify',
  },
})