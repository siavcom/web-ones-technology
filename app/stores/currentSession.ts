// index.ts
/* en nuxt.config.ts (dio error al arrancar)
modules: [
  '@pinia/nuxt'
  ,
        {
            autoImports: [
              // automatically imports `defineStore`
              'defineStore' // import { defineStore } from 'pinia'
            ]
          }
        ]
*/

//import { defineStore, acceptHMRUpdate } from 'pinia'

import { acceptHMRUpdate } from "pinia";

import { io } from "socket.io-client";
//import { DefaultEventsMap } from "@socket.io/component-emitter";

//import { createPersistedStatePlugin } from 'pinia-plugin-persistedstate-2'
let passStore = ''
// let socketId = ''



export const Session = defineStore(
  "currentSession",
  () => {
    const id_con = ref("");
    const user = ref("");
    const pass = ref("********");
    const nom_emp = ref("");
    const url = ref("");
    const dialect = ref("postgres");
    const fpo_pge = ref(new Date().toDateString());
    const logoEmp = ref("");  // Logo base 64
    const fileLogoEmp = ref(''); // Nombre del logo a obtener
    const Var = ref({});
    const menu = ref([]);
    const socket = ref() // false; //: any = ref(null);  //  faltaba ref(null). Queda mejor con false
    //  let passStore = ''
    // const socketConnection = {};
    const socketIo = ref(false);
    const shareSession = ref(0)
    //    let socketId = ''


    // actions: { // aqui van todas las funciones que uno defina

    async function openSocket() {
      let urlSocket = url.value;
      const lon = urlSocket.length;
      urlSocket = urlSocket.slice(0, lon - 1);


      /* 11 Diciembre 2026
      if (1 == 0 && socketConnection[nom_emp.value])
        socketConnection[nom_emp.value].connect(urlSocket, {
          forceNew: true,
        });
      else
      */
      //socketConnection[nom_emp.value] = io.connect(urlSocket, {
      socket.value = io.connect(urlSocket, {
        auth: {
          nom_emp: nom_emp.value,
          user: user.value,
          pass: pass.value,
        },
      });

      // socket.value = socketConnection[nom_emp.value];
      /*
      if (!socket.value || !socketIo.value) {
        console.log(
          "Socket url=>>>>>>>>>>>>>>>>",
          urlSocket,
          "id_con=",
          id_con.value,
          "socket.value=",
          socket.value
        );
        
        socket.value = io(urlSocket, {
          auth: {
            nom_emp: nom_emp.value,
            user: "administrator",
            pass: "XASddweef12234esasasf.@dsesddsddsd",
          },
        });
        */
      //      console.log("Socket url=>>>>>>>>>>>>>>>>", urlSocket, "json=", json);
      // Pasword invalido
      socket.value.on("loginFail", (res: string) => {

        MessageBox(res, 16, "Login failed");
        pass.value = "";

        //socketDisconnect(socket.value, res);
        return
      });

      // Password correcto, leemos datos de la empresa (logo y otros)
      socket.value.on("loginOk", async (res: {}) => {

        // socketId = socket.value.id;
        //res={ id: name, dialect: options.dialect, fpo_pge }
        // obtenemos datos de conexión
        id_con.value = res.id;
        shareSession.value = 0

        fpo_pge.value = await stringToDate(res.fpo_pge);
        console.log('openSocket loginOk========>', res.fpo_pge, 'fpo_pge.value', fpo_pge.value)
        dialect.value = res.dialect;


        // Nitro server
        const data = await $fetch('/api/callServer',
          {
            method: 'post',    // Se necesita para que haga la llamada y retorne los datos
            body: {
              call: 'iniEmpresa',
              empresa: nom_emp.value,
              user: user.value,
              password: passStore,
              id_con: id_con.value, // ID de la conexión
            },

          }
        )
        passStore = 'XXXXXXXXXXXXXXXXX'

        if (data.error) {
          console.error(" Nitro Server Error: ", data.message)
          MessageBox(data.message, 16, "Nitro Server Error");
          return;
        }

        logoEmp.value = data.logoEmp;
        //   console.log("1) Ok >>>>>> Socket Connection sucefully data=", logoEmp.value);

        /*
        if (data.logoEmp && data.logoemp.length > 10) {

          logoEmp.value = data.logoEmp;
          console.log("2) Ok >>>>>> Socket Connection sucefully data=", logoEmp.value);

        }
        */
      });

      // Imprime PDF en el navegador
      socket.value.on("pdfReport", async (res: {}) => {
        const htmlReport = res.htmlReport;
        await navigateTo(htmlReport, {
          open: {
            target: "_blank",
          },
        });
      });

      socket.value.on("error", (error) => {
        console.error('2)Open socket error: ' + error)
        MessageBox('2)Open socket error: ' + error, 16, "-- SQL Error --");
        if (error == "Timeout or connection error") {
          const router = useRouter();
          router.push("/Login");
        }

        console.warn("Error SQL=", error);
        return
      });

      socket.value.on("desconecta", (error: string) => {
        socketDisconnect(socket.value, error);
      });

      /*
      socket.value.on("broadcast", (res: []) => {
      });
     */
      socketIo.value = true;

      if (socket.value) {
        return true;
      }
      return false;
    }

    /// /////////////  open  ///////////////////
    // Hace la conexion al servidor NODEJS que
    // comunica con el servidor de SQL
    /// ////////////////////////////////////////
    async function open(password?: string) {
      //  let url: any = this.url
      const router = useRouter();
      if (
        nom_emp.value.length == 0 ||
        user.value.length == 0 ||
        password.length == 0
      ) {
        router.push("/Login");
        return;
      }
      //console.log("open password=", password);
      /*
            try {
      
              console.log("open useFetch Empresas ");
              const { data } = await useFetch('/api/callServer',
                {
                  method: 'post',    // Se necesita para que haga la llamada y retorne los datos
                  body: { call: 'leeEmpresas' }
                }
              )
      
              console.log('After open current session url=', url.value, 'data', data.value)
              const dat_emp = data.value
              url.value = dat_emp[nom_emp.value].url; // obtenemos el url del servidor node
      
              //  logoEmp.value = dat_emp[nom_emp.value].logoEmp;
              if (dat_emp[nom_emp.value].logoEmp && dat_emp[nom_emp.value].logoEmp.length > 0)
                logoEmp.value = await obtLogo(dat_emp[nom_emp.value].logoEmp)
      
            } catch (error) {
              console.warn("No existe empresa ", nom_emp.value);
              MessageBox(
                "No esta definida la empresa :" + nom_emp.value,
                16,
                "SQL Error "
              );
            }
      */
      //await openSocket();

      if (await openSocket()) {

        const def_con = {
          nom_emp: nom_emp.value,
          user: user.value,
          pass: password,
        };

        passStore = password;

        const json = JSON.stringify(def_con);
        console.log('Hay socket emit password,json=', json)
        socket.value.emit("login", json); // hace login
        if (password.length > 0) pass.value = "";

        return;
      }

    }

    /// ////////////////////////////////
    // lee el Menu de la empresa
    // comunica con el servidor de SQL
    /// ////////////////////////////////////////
    async function leeMenu() {
      //  sin no se ha inicilizado la conexion aborta todo
      menu.value = []  // vaciamos el menú

      if (id_con.value == "") {
        shareSession.value = 0
        const router = useRouter();
        router.push("/Login");
        return;
      }

      const dat_vis = {
        id_con: id_con.value,
        tip_llamada: "SQLEXEC",
        // tok_aut: this.tok_aut,
        query: "SELECT * from vcomeprg order by num_prg,sis_sis,tpr_prg",
      };

      // 11 Diciembre 2026  socket.value = socketConnection[nom_emp.value];
      // console.log('************storage leeMenu sockets=', socketConnection)

      if (socket.value) {   // 

        // hay socket.value
        await socket.value.emit("sql async", dat_vis, (response) => {
          /*
      try {
         const res= await axios.post(url.value + "sql", dat_vis, {
          headers: { "Content-type": "application/json" },
        });
        response=res
      }catch (error) {
        console.log("Read Menu ", " Error", error);
        MessageBox(error.toJSON(), 16, "Back-End error ");
        const router = useRouter();
        router.push("/Login");
        return;
        // si no es un error de desconexion
      }
      */

          var data = [];

          for (let i = 0; i < response.length; i++) {
            const registro = {};
            for (const nom_cam in response[i]) {
              registro[nom_cam.toLowerCase()] = response[i][nom_cam];
            }

            data.push(registro); //  asigna todos los datos de cada opcion del menu

            const pre = data[i].tpr_prg === "S" ? "" : "-";
            let des_prg = data[i].des_prg.replace(String.raw`\<`, "");
            des_prg = des_prg == null ? "" : des_prg;
            data[i].des_prg = pre + des_prg;

            // response.data[i].des_prg = pre + response.data[i].des_prg.replace(String.raw`\<`, '')
          }
          //const menu = JSON.stringify(response.data)
          menu.value = data;
          // console.log('************storage leeMenu *****************************menu=', menu.value)
          /*
          console.log(
            "Pinia ======leeMenu=====",
            menu.value,
            logoEmp.value,
            response
          );
          */
          // Lectura de variables publicas
          dat_vis.query = " select * from publicvar";

          try {
            // const result = await axios.post(url.value + "sql", dat_vis);

            socket.value.emit("sql async", dat_vis, (data) => {
              console.log("1) storagePinia data", data[0]);
              if (data && data.length > 0) {
                Var.value = data[0];

                for (const comp in Var.value) {
                  if (typeof Var.value[comp] == "string") {
                    const Variable = Var.value[comp];

                    // Checa si es una fecha
                    if (
                      typeof Variable == "string" &&
                      +Variable.slice(0, 4) >= 1900 &&
                      +Variable.slice(0, 4) <= 2100 &&
                      Variable.slice(4, 5) == "-" &&
                      +Variable.slice(5, 7) > 0 &&
                      +Variable.slice(5, 7) < 13 &&
                      Variable.slice(7, 8) == "-" &&
                      +Variable.slice(8, 10) > 0 &&
                      +Variable.slice(8, 10) < 32 &&
                      Variable.slice(10, 11) == "T"
                    ) {
                      Var.value[comp] = Variable.substring(0, 10); //   replace('T',' ') // Quitamos la T
                    }
                  }
                  // Guardamos variables publicas

                  if (Public.value[comp]) {
                    Public.value[comp] = Var.value[comp];

                  }
                }

                Public.value.dialect = dialect.value.toLowerCase()
                if (Var.value.de1_pge) {
                  Public.value.des_mon1[1] = Var.value.de1_pge
                  Public.value.des_mon1[2] = Var.value.de2_pge
                  Public.value.des_mon1[3] = Var.value.de3_pge
                  Public.value.des_mon1[4] = Var.value.de4_pge
                  Public.value.des_mon1[5] = Var.value.de5_pge

                  Public.value.pro_mon1[1] = Var.value.pr1_pge
                  Public.value.pro_mon1[2] = Var.value.pr2_pge
                  Public.value.pro_mon1[3] = Var.value.pr3_pge
                  Public.value.pro_mon1[4] = Var.value.pr4_pge
                  Public.value.pro_mon1[5] = Var.value.pr5_pge

                  Public.value.des_imp1[0] = Var.value.di0_pge
                  Public.value.des_imp1[1] = Var.value.di1_pge
                  Public.value.des_imp1[2] = Var.value.di2_pge
                  Public.value.des_imp1[3] = Var.value.di3_pge
                  Public.value.des_imp1[4] = Var.value.di4_pge
                  Public.value.des_imp1[5] = Var.value.di5_pge
                  /*
                                  Var.value.des_imp1[0] = Var.value.di0_pge
                                  Var.value.des_imp1[1] = Var.value.di1_pge
                                  Var.value.des_imp1[2] = Var.value.di2_pge
                                  Var.value.des_imp1[3] = Var.value.di3_pge
                                  Var.value.des_imp1[4] = Var.value.di4_pge
                                  Var.value.des_imp1[5] = Var.value.di5_pge
                  */
                  //        dec_mon1: ["", "", "", "", ""],
                  Public.value.val_mon1[1] = Var.value.va1_pge
                  Public.value.val_mon1[2] = Var.value.va2_pge
                  Public.value.val_mon1[3] = Var.value.va3_pge
                  Public.value.val_mon1[4] = Var.value.va4_pge
                  Public.value.val_mon1[5] = Var.value.va5_pge
                }
                /*
                                Var.value.val_mon1[1] = Var.value.va1_pge
                                Var.value.val_mon1[2] = Var.value.va2_pge
                                Var.value.val_mon1[3] = Var.value.va3_pge
                                Var.value.val_mon1[4] = Var.value.va4_pge
                                Var.value.val_mon1[5] = Var.value.va5_pge
                */
                for (const comp in Public.value) {
                  if (Var.value[comp]) {
                    Public.value[comp] = Var.value[comp];

                  }
                }
              }

              console.log("2)Pinia Public.value=", Public.value, 'Var.value', Var.value);

            }

            );
          } catch (error) {
            console.warn("Can't read view publicvar", error);
          }
        });
      }
    }
    //////////////////////////////////

    function updateMenu(menuObt: any[]) {
      menu.value = menuObt;
    }

    //////////////////////////////////////////////
    // funcion obtLogo
    // Obtiene el logo de la empresa en base64 del servidor de nuxt (nitro)
    /////////////////////////////////////////////////

    async function obtLogo(fileLogoEmp: string) {
      const call = {
        method: 'post',    // Se necesita para que haga la llamada y retorne los datos
        body: {
          call: 'imgBase64',
          nameFile: fileLogoEmp
        }
      }

      const { data } = await useFetch('/api/callServer', call)
      const srcLogo = data.value //document.getElementById('bannerImg');

      //      localStorage.setItem("imgData", srcLogo);
      //      console.log('4) obtLogo() header file=', srcLogo)
      //      const dataImage = localStorage.getItem('imgData');
      //return dataImage;

      return srcLogo;
    }

    ///////////////////////////////////////////////////
    // watchers
    ////////////////////////////////////////////////////

    /*  watch(
        () => nom_emp.value,
        (new_emp, old_val) => {
        
          if (new_emp != old_val) {
            //  id_con.value = "";
            //  menu.value = []
          }
        },
        { deep: false }
      );
  */
    /**
     * @definition : Si hay id_con (id de conexion ) y nombre de empresa lee meu de empresa
     * 
     * 
     */
    /********************************************** */
    watch(
      () => id_con.value,
      (new_id, old_val) => {

        if (new_id != old_val) {
          if (new_id.length > 9 && nom_emp.value.length > 2) {
            // console.log("1) currentSesion watch id_con", new_id, old_val, 'Sockets=', socketConnection);
            leeMenu();
            return
          }
          else {
            //  console.warn("2) desconeccion de sockets", new_id, old_val, 'Sockets=', socketConnection);
            socketDisconnect(socket.value, "Connection lost");
          }
        }
      },
      { deep: false }
    );


    watch(
      () => pass.value,
      (new_pass, old_val) => {


        if (new_pass == "") return;

        const password = new_pass;

        if (
          password.length > 3 &&
          user.value.length > 0 &&
          nom_emp.value.length > 1
        ) {
          //console.log("watch password=", new_pass, user.value, nom_emp.value);
          // pass.value = "";

          open(password);
        }
      },
      { deep: false }
    );

    //const doneMenu = computed(() =>
    //  menu.value.filter((menu) => menu.value.done)
    //);

    const socketDisconnect = (socketDis: any, men: string) => {
      MessageBox(men, 16, "-- SQL Server disconnection --", 3000);
      pass.value = "";
      socketIo.value = false;
      id_con.value = "";
      menu.value = [];
      nom_emp.value = ''
      logoEmp.value = ''
      //socket.off();
      //socket.destroy();
      //socket.cache.clear();
      if (socketDis)
        socketDis.disconnect();
      //  console.warn("socket disconnect");
    };

    const sendMessage = (req: {}) => {
      socket.value.emit(req.msg, req.data);
    };

    const logOut = () => {
      $reset(); //  resetea lo valores a originales
      // desde la aplicacion haria lo mismo session.$reset()
      router.push("/");
    };

    // Llama al back-end para actualizar la base de datos por medio de sockets
    const updateSql = async (dat_act: {}) => {
      if (!socket.value) {
        openSocket();
        if (!socket.value) {
          const router = useRouter();
          MessageBox("Back end connection fail", 16, "Error");
          router.push("/Login");
          return;
        }
      }
      let data;

      //        .emit("sql async", dat_act, (res: []) => {
      try {
        const response = await socket.value.emitWithAck("sql async", dat_act);
        //console.log("1 Session Socket emit data", response);
        return response;
      } catch (err) {
        //console.error("2 Session Socket emit data", err);
        MessageBox("Back end connection fail" + err, 16, "Error");
        return null;
      }
      /*
        if (response.error) {
          console.error(response.error);
          reject(response.error);
        }

        */
    };
    /*      socket
        .emit("sql async", dat_act, (response) => {
          if (response.error) {
            console.error(response.error);
            reject(response.error);
          }
        else {  
          console.log("1 Session Socket emit data", response);
          resolve()
          data=[response]
        }  
        })
        .then(() => {
          console.log("2 Session Socket emit data", data);
          return data;
        });
         
      };
     */
    return {
      id_con,
      nom_emp,
      user,
      pass,
      menu,
      url,
      dialect,
      fpo_pge,
      logoEmp,
      // doneMenu,
      Var,
      socketIo, // true cuando esta inicializado socket
      fileLogoEmp,
      //  socket,   // Socket de conexion
      //  sockets,
      shareSession,
      /////// funciones //////////////////////////
      updateSql,
      sendMessage,
      logOut,
      openSocket,
      //////////////////////////////////////////////

    };
  },
  {
    //    persist: { storage: persistedState.sessionStorage },
    persist: {
      storage: piniaPluginPersistedstate.sessionStorage(),
      //  omit: ['sockets', 'socketIo'],
    },

  }
);

if (import.meta.hot) {
  import.meta.hot.accept(acceptHMRUpdate(Session, import.meta.hot));
}

/* puede utilizar watch'ers 
 pude ser reactiva
 desde la aplicacion cse puede actualizar todos los valores desde el obejo
   session.$patch({ id_con.value: '',
      user.value: '',
      nom_emp.value: '',
      url: '',
      menu: []})

   
 */
