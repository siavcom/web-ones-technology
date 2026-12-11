/***************************************************
// @baseClass  : Container
// @class : data_detail
// @Description : Contenedor de datos de Mail y WhatsApp para enviar documentos
// @author: El Fer Blocks (Fernando Cuadras)
// @Creation : 2025-12-15
// @Update Date  : 2026-02-03
****************************************************/
/*
/////////////////// Server WebSocket /////////////////////

const { status, data: wsData, send, open, close } = useWebSocket(`ws://${location.host}/api/sendDocto`, {
  autoReconnect: {
    retries: 3,
    delay: 1000,
    onFailed() {
      alert('Failed to connect WebSocket after 3 retries')
    },
  },
  autoClose: false
  /*heartbeat: {
    message: 'ping',
    interval: 1000,
    pongTimeout: 1000,
  },

})

*/

/*
let whatsappReady = ref(false);
let whatsAppQR = ref("");
let transport = ref("");
*/

// public unWatch = unWatch();

///////////////////////////////////////
// Base class
///////////////////////////////////////

import { CONTAINER } from "@/classes/Container";

/////////////////////////////////////////
// Component import
//////////////////////////////////////
import { PHONE } from "./phone";
import { SUBJECT } from "./subject";
import { MESSAGESEND } from "./menssageSend";
import { EMAIL } from "./email";
import { CC } from "./cc";
import { BCC } from "./bcc";
import { Bt_send } from "./Bt_send";
import { Bt_close } from "./Bt_close";
import { DISPLAYQR } from "./displayQr";
import { attachFiles } from "../attachFiles";

export class data_detail extends CONTAINER {

  //whatsappReady = ref(false);
  //whatsAppQR = ref("");
  transport = ref("Sin asignar");

  QRVisible = computed(() => {
    return this.transport.value == 'whatsapp' && !this.Form.whatsappReady.value ? true : false;
  });

  DataVisible = computed(() => {
    return this.transport.value == 'whatsapp' && !this.Form.whatsappReady.value ? false : true;
  });

  ///////////////// whatch Server WebSocket /////////////////////
  /*
    unWatch = watch(wsData, (newData) => {
  
      console.log('=============== watch NewData=>>>>>', newData)
  
      if (!newData) return;
  
      const data = JSON.parse(newData)
      //const data = newData
      const result = data.result
      const message = data.message ? data.message : ''
  
      //console.log('watch result=', result, ' data=', data)
  
      switch (true) {
  
        case result == 'NoReady':
          whatsappReady.value = false
          console.log('1) WhatsApp error:', message)
          //   const router = useRouter();
          //   router.push('/WhatsApp/Pro/Vincular');
          return;
  
        case result == 'WhatsAppReady':
          //  console.log('1) WhatsApp Ready=', data.data)
          if (data.data) {
            whatsappReady.value = true;
          }
          whatsAppQR.value = ''
          // MessageBox('WhatsApp listo', 1, "WhatsApp");
          //   this.Form.data_detail.block[0].prop.Visible = false
          //  this.Form.data_detail.block[1].prop.Visible = true
          //   this.Form.data_detail.block[2].prop.Visible = true
          return
  
          break
  
  
        case result == 'QrCode':
  
          whatsAppQR.value = data.data
          console.log(' transport QrCode=', whatsAppQR.value)
          return
          break
  
        case result == "message" && this.displayQr.prop.Visible:
          //  console.log('WebSocket message=', data.data)
          // 0=mensaje sin titulo
          // 1=Informacion solamente
          // 2=? pregunta Cancel Abort Retry
          // 4=? pregunta No Ok
          MessageBox(data.data, 1, "Message");
          return
          break
  
        case result == 'error':
          MessageBox(data.data, 16, "Web Socket Error ");
          return
          break
        case result == 'sentMail':
          MessageBox(`From: ${data.data.envelope.from} To: ${data.data.envelope.to[0]} `, 1, "Mail sent OK ");
          return
          break
        case result == 'mailError':
          MessageBox(message, 16, "Mail sent Error ");
          return
          break
        case result == 'whatsAppError':
          MessageBox(data.data, 16, "Whatsapp sent Error ");
          return
          break
        default:
          console.log('WebSocket default, result=', result, ' data=', data.data)
          return
          break
  
      }
  
    }, { deep: true })
  */
  public displayQr = new DISPLAYQR()
  public phone = new PHONE()
  public subject = new SUBJECT();
  public email = new EMAIL()
  public cc = new CC()
  public bcc = new BCC()
  public messageSend = new MESSAGESEND()
  public Bt_send = new Bt_send();

  public Bt_close = new Bt_close();

  constructor() {
    super()

    this.prop.BaseClass = 'modalContainer'   //'modalContainer'
    this.prop.Visible = false
    this.style.width = '80%'

    this.displayQr.prop.Value = ref(this.Form.whatsAppQR) // pasamos por referencia el valor

    //this.displayQr.prop.Value = QRVisible // pasamos por referencia el valor

    // =======================<Bloque 0 >===============
    const container = this.container

    this.block[0] = structuredClone(container)
    this.block[0].component = {
      [0]: this.displayQr,

    }
    this.block[0].title = 'Vincular WhatsApp'
    this.block[0].prop.Visible = this.QRVisible //.value // computed
    this.block[0].Style = {
      display: 'flex',
      justifyContent: 'center',
      fontSize: "20px",
      fontWeight: "bold"
    }

    // =======================<Bloque 1 >=====================

    this.block[1] = structuredClone(container)
    this.block[1].component = {
      [0]: this.phone,
      [1]: this.email,
      [2]: this.cc,
      [3]: this.bcc,
      [4]: this.subject,
      [5]: this.messageSend,

    }
    this.block[1].title = 'Datos'
    this.block[1].prop.Visible = this.DataVisible //.value
    this.block[1].Style = {
      display: 'flex',
      justifyContent: 'center',
      fontSize: "20px",
      fontWeight: "bold"
    }

    // =======================<Bloque 2 >=====================

    this.Bt_send.prop.Visible = this.transport.value == 'whatsapp' ? !this.QRVisible.value : true;

    this.block[2] = structuredClone(container)
    this.block[2].component = {
      [0]: this.Bt_send,
      [1]: this.Bt_close
    }
    this.block[2].style = {
      display: 'inline-flex',
      gap: '300px',  // Espacio entre botones
      padding: '8px'
    }
    //display: inline-flex;
    this.block[2].prop.Visible = true;
    this.Bt_send.prop.Visible = this.DataVisible;

  }

  /**
   * @deprecated : Inicializa whatsApp
   * 
   */
  async open(transporte: string) {  //transporte: string
    console.log('open transporte=', this.transport)
    this.transport = transporte.toLowerCase();  // asignamos el transporte a la forma

    if (transporte == 'whatsapp') {
      this.Form.data_detail.phone.prop.Visible = true;
      this.Form.data_detail.email.prop.Visible = false;
    } else {
      this.Form.data_detail.phone.prop.Visible = false;
      this.Form.data_detail.email.prop.Visible = true;
    }
    /*  Se quita 1 enero 2026
        if (View.vi_cap_comedoc) {
          const comedoc = await goto(0, 'vi_cap_comedoc');
          const Json = comedoc.obs_unn && comedoc.obs_unn.trim().length > 10 ? comedoc.obs_unn : '';
          let mailJson = {};
          try {
            mailJson = JSON.parse(Json);
          } catch (error) {
            mailJson = {};
          }
    
          //this.Form.data_detail.block[1].prop.Visible = true
          //this.Form.data_detail.block[2].prop.Visible = true
          let tipo = ''
          // Ingreso, Egreso o Traslado
          if (comedoc.tip_cfd == 'I' || comedoc.tip_cfd == 'E' || comedoc.tip_cfd == 'T') {
            switch (true) {
              case comedoc.tip_cfd == 'I' || comedoc.tip_cfd == 'E':
                tipo = 'CFDI'
                break
              case comedoc.tip_cfd == 'I':
                tipo = 'Complemento de pago'
                break
              case comedoc.tip_cfd == 'T':
                tipo = 'Carta porte/Traslado'
                break
            }
    
          }
          this.Form.data_detail.subject.prop.Value = `Envio de ${tipo} ${comedoc.tdo_tdo} número ${comedoc.ndo_doc}  de ${Public.value.nem_pge.trim()}. Ref: ${comedoc.ref_doc.trim()}  `;
          let messageSend = mailJson.text ? mailJson.text : this.Form.data_detail.subject.prop.Value
          messageSend = messageSend.replace('<<des_tdo>>', comedoc.des_tdo).replace('<<ndo_doc>>', comedoc.ndo_doc.toString());
          this.Form.data_detail.messageSend.prop.Value = messageSend;
          this.Form.data_detail.email.prop.Value = this.Form.data_detail.email.prop.Value > ' ' ? this.Form.data_detail.email.prop.Value : comedoc.ema_nom;
          this.Form.data_detail.phone.prop.Value = this.Form.data_detail.phone.prop.Value > ' ' ? this.Form.data_detail.phone.prop.Value : comedoc.tco_nom;
    
        }
        */
    //const mailFrom = mailJson.from ? mailJson.from : ''

    this.Form.block[this.Form.data_detailBlock].prop.Visible = true; // Mostrar el bloque de entrada de datos

    this.block[1].title = 'Datos ' + transporte.toUpperCase()
    //transport = ''
    this.Form.report.displayPdf.prop.Visible = false

    this.prop.Visible = true

    if (transporte == 'whatsapp' && !this.Form.whatsappReady.value) {
      /*
            let message = {
              transport: 'whatsapp',
              job: 'open',
            }
            send(JSON.stringify(message))
      */
      const message = {
        transport: 'whatsapp',
        job: "init",

      }

      //send(JSON.stringify(message))
      this.Form.sendMessage(JSON.stringify(message))
      //  MessageBox("WhatsApp no está listo aún. Vincule WhatsApp desde tu celular.", 1, "Advertencia");
      //   const router = useRouter();
      //   router.push('/WhatsApp/Pro/Vincular');

    }

    this.block[2].prop.Visible = true  // botones de control bt_send y bt_close

  }

  async close() {
    this.prop.Visible = false
    this.Form.block[this.Form.data_detailBlock].prop.Visible = false; // Mostrar el bloque de entrada de datos
    this.Form.report.displayPdf.prop.Visible = true
  }

  // Envio de mensaje por servidor web-sockets sendDocto
  async sendData() {
    console.log('data_detail sendData transporte=', this.transport)
    //const session = Session()
    //const { data } = await useAsyncData('id', () => session.id_con)

    // const { nom_emp } = storeToRefs(session)  //pasa los elementos por referencia al Global

    this.Form.data_detail.close()

    console.log('data_detail sendData this=', this)
    //console.log('data_detail sendData attachments=', attachFiles)
    const attachments = await attachFiles(this.Form)
    let message = {}

    if (this.transport == 'whatsapp') {
      let phone = this.Form.data_detail.phone.prop.Value.replaceAll('+', '')
      phone = phone.replaceAll(' ', '')
      phone = phone.replaceAll('-', '')
      phone = phone.replaceAll('(', '')
      phone = phone.replaceAll(')', '')
      phone = phone.replaceAll('.', '')
      phone = phone.trim()
      if (phone.slice(0, 2) == '52') {  // Numeros de Mexico
        if (phone.length == 12) {
          phone = phone.replace('52', '521')
        }
      }
      if (phone - length == 10)  // telefonos de México
        phone = '521' + phone
      console.log('phone length:', phone, phone.length)
      if (phone.length != 13) {
        //this.Form.data_detail.open()
        this.Form.data_detail.phone.prop.ErrorMessage = 'El número de teléfono debe tener 12 o 13 dígitos'
        this.Form.data_detail.phone.prop.Valid = false

        return
      }

      message = {
        nom_emp: Public.value.nom_emp,
        transport: 'whatsapp',
        job: 'sendMedia',
        data: {
          phone: phone,
          message: this.Form.data_detail.messageSend.prop.Value,
          attachments
        }
      }

    }

    if (this.transport == 'mail') {
      /*
      if (View.vi_cap_comedoc) {
        const comedoc = goto(0, 'comedoc')

        const Json = comedoc.obs_unn && comedoc.obs_unn.trim().length > 10 ? comedoc.obs_unn : '';

        let mailJson = {};
        let mailFrom = '';

        try {
          mailJson = JSON.parse(Json);
          // mailFrom = mailJson.from ? mailJson.from : '';
        } catch (error) {
          mailJson = {};
          // MessageBox('Error obteniendo datos del del mail ')
        }
      }
      */

      const session = Session()
      const { id_con } = storeToRefs(session)

      message = {
        id_con: id_con.value,
        //  nom_emp: nom_emp.value,
        transport: 'mail',
        //  from: mailFrom,
        to: this.Form.data_detail.email.prop.Value,
        cc: this.Form.data_detail.cc.prop.Value,
        bcc: this.Form.data_detail.bcc.prop.Value,
        subject: this.Form.data_detail.subject.prop.Value,
        text: this.Form.data_detail.messageSend.prop.Value,
        html: '',
        attachments,

      }

    }
    // El mensaje se enviará a través del boton de  WhatsApp
    console.log('Sending message via WebSocket send:', this.Form.sendMessage) //, message);
    this.Form.sendMessage(JSON.stringify(message));
    //this.Form.bt_whatsApp.send(message)

  }

}
