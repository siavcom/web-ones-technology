<template>
  <div :id="Id + '_component'" class="divi_imgButton button imgbutton_class1" :title="This.prop.ToolTipText"
    :style="Styles.style" v-show="This.prop.Visible" @click="click()">
    <!-- UButton  
      class="imgbutton imgbutton_class2" @click.stop="click()" :style="{ width: '100%', ...This.buttonFooterStyle }">
     :style="{ display: 'block', width: '100%', ...This.buttonImgFooterStyle 
    
    -->
    <button :id="Id" :label="prop.Image.trim() == '' ? prop.Caption : ''" v-show="prop.Visible"
      :disabled="prop.ReadOnly || prop.Disabled" :tabindex="prop.TabIndex" @focus="onFocus" @focusout="focusOut"
      class="imgbutton button_class2" @pointerup="click()" :style="buttonStyle">
      <img :id="Id + '_img_'" v-if="prop.Image.length > 0" :src="prop.Image" :alt="prop.Value"
        class="imgbutton imgbutton_class3" :style="imgButtonStyle" />
      <!--{{ prop.Image.length == 0 ? prop.Caption : '' }}-->
      <label :id="Id + '_label_'" v-if="prop.Caption.length > 0" word-wrap: v-show="prop.Visible"
        class="imgbutton imgbutton_class4" :style="Styles.captionStyle">
        {{ prop.Caption }}</label>
    </button>
    <!--v-if="prop.Image.length > 0"  -->
    <!--/UButton-->

    <component :id="Id + '_component_' + compMain" v-for="(compMain) in This.main" :key="compMain"
      :is="impComponent(This[compMain].prop.BaseClass)" v-model:Value="This[compMain].prop.Value"
      :ShowError="This[compMain].prop.ShowError" :Registro="props.Registro" :prop="This[compMain].prop"
      :style="This[compMain].style" :position="This[compMain].position" class="imgbutton imgbutton_class5"
      @click.stop="click" @focus.stop="onFocus">
    </component>

  </div>
</template>

<script setup lang="ts">

const props = defineProps<{

  Value: any;
  Registro: 0;  // Se pone para el manejo de grid

  prop: {

    Autofocus: false;
    BaseClass: "EditText";
    Capture: true;

    ControlSource: string;
    Currency: '   '; //USD,EUR,MXN
    CurrencyDisplay: 'code'; //to use the ISO currency code.

    Decimals: number;
    Disabled: boolean;

    ErrorMessage: '';

    Field: "";
    First: boolean;
    Focus: boolean;
    Format: "";

    Grid: false;

    Help: false;

    htmlId: string;

    InputMask: "";

    Key: number;

    MaxLength: 0;
    Min: number;
    Max: number;

    Name: string;
    Notation: 'standard'; //standard,scientific,enginniering,compact
    Nu: 'arab';//

    Placeholder: "";

    ReadOnly: false;
    RefValue: null;

    Status: string;
    ShowError: boolean;

    Style: string; // decimal, currency,percent,unit

    TabIndex: number;
    Tag: "";
    textLabel: "";
    This: null;
    ToolTipText: string;
    Type: string;

    Valid: true;
    Value: string;
    View: "";
    Visible: true;
    When: boolean;

  };

}>();

const Component = toRef(() => props.prop.This)
const This = Component.value  // falta probar reactividad utilizando Component.value.This

const Este = props.prop.This
const captionStyle = reactive({ ...Este.captionStyle })
const inputStyle = reactive({ ...Este.inputStyle })
const divStyle = reactive({ ...Este.style })
const buttonStyle = reactive({ ...Este.buttonStyle })
const imgButtonStyle = reactive({ ...Este.imgButtonStyle })

let inFocus = false
/*
const style.pointerEvents=This.prop.ReadOnly ? 'none' : 'auto'
const styel.opacity=!This.prop.ReadOnly ? '1' : '0.5'

const style = computed(() => {
  style.pointerEvents=This.prop.ReadOnly ? 'none' : 'auto'
  styel.opacity=!This.prop.ReadOnly ? '1' : '0.5'
})
*/

const Styles = reactive(
  {
    captionStyle: captionStyle,
    inputStyle: inputStyle,
    style: divStyle,
    //invalidInputStyle: invalidInputStyle
  })

//const Id = This.prop.Name + props.Registro.toString().trim()

const Id = This.prop.Name + '_' + Math.floor(Math.random() * 1000).toString() //props.Registro.toString().trim()
This.Id = Id
let thisElement: Element | null

This.prop.htmlId = Id

This.Id = Id
This.Recno = props.Registro

const ToolTipText = ref(true)

/////////////////////////////////////////////////////////////////////
// focusOut
// Descripcion: Cuando pierda el foco el componente , actualizamo el valor en cursor local
/////////////////////////////////////////////////////////////////
const focusOut = async () => {
  ToolTipText.value = true  // Activamos el ToolTipText
  inFocus = false
};
/*
const showVisible = async (visible: boolean) => {
  console.log('button ', this.prop.Name, visible)
  This.prop.Visible = true

};

This.show = ref(showVisible())
*/

const click = async () => {
  console.log('button click()', props.prop.Name, 'Disabled', props.prop.Disabled, 'ReadOnly', props.prop.ReadOnly)
  if (props.prop.Disabled || props.prop.ReadOnly)
    return
  // Si esta en un grid checa sus estatus de todas las columnas
  if (!await checkGrid())
    return

  if (This.prop.ReadOnly)
    return
  ToolTipText.value = false  // Activamos el ToolTipText
  // await This.when()
  if (!This.prop.Disabled) { // && This.Form.prop.BaseClass.toLowerCase() == 'form'
    await nextTick()

    This.Form.eventos.push(This.prop.Map + '.click()')
  }// else
  //This.click()

}

const onFocus = async () => {
  if (inFocus)
    return
  // Si esta en un grid checa sus estatus de todas las columnas
  if (!await checkGrid())
    return
  inFocus = true
  ToolTipText.value = false  // Desactivamos el ToolTipText

  if (!This.prop.Disabled) {
    if (This.beforeWhen)
      await This.beforeWhen()

    This.prop.ReadOnly = !await This.when()

  }
}

const checkGrid = async () => {
  if (This.Parent.BaseClass != "grid")
    return true

  const grid = This.Parent
  //console.log('EditText onFocus Grid Name', This.prop.Name)
  for (const comp in grid.elements) {
    const compName = grid.elements[comp].Name
    // 24/Dic/2024 .- Se aumenta que sea componente Capture
    if (grid[compName].prop.Status != 'A' && grid[compName].prop.Capture && !grid[compName].prop.Valid) {
      console.log('EditText onFocus Grid Status comp=', compName, 'Estatus=', grid[compName].prop.Status)
      return false
    }
  }
  return true
}

watch(
  () => props.prop.Value,
  (new_val, old_val) => {
    console.log('Button cambio Value', new_val, old_val)
  },
  { deep: false }
);

////////////////////////////////////////
// Registro
// Nota: Lee de la base de datos local segun el valor de Registro
//       Se utiliza para el manejo de grid
///////////////////////////////////////
watch(
  () => props.Registro,
  async () => {
    This.Recno = props.Registro
  },
  { deep: true }
);

////////////////////////////////////////
// Hacer el set focus 
///////////////////////////////////////

watch(
  () => This.prop.Focus, //props.prop.Focus,
  (new_val: any, old_val: any) => {
    if (!new_val) {
      return
    }
    This.prop.Focus = false
    console.log('1)imgButton Watch Focus Name=', This.prop.Name)

    // Se pidio desde afuera el setFocus
    console.log('2.1) imgButton Watch Focus document.activeElement=', document.activeElement)
    console.log('2.2) imgButton Watch thisElement=', thisElement)

    //   if (thisElement.focus)
    thisElement.focus();

    setTimeout(function () {
      thisElement.focus({ focusVisible: true });
      // thisElement.select();

    }, 0);

    return
  },
  { deep: false }
)

onMounted(async () => {
  // Styles.captionStyle       :style="{ 'word-wrap': 'break-word', 'font-size': style.fontSize, 'color': style.color }"
  thisElement = document.getElementById(Id)  // Obtiene el id de este componente en el DOM
  Styles.inputStyle.width = '100%' //  divStyle.width

  This.Recno = props.Registro

  if (props.Registro > 0) {
    if (props.prop.ControlSource.length > 0) {
      await readCampo(props.prop.ControlSource, props.Registro)
    }

  };
  //  console.log('imgButton onMounted Name=', props.prop.Name, 'Src=', props.prop.Image, 'Style', Styles)

  if (This.prop.Image.length > 0) {
    inputStyle.boxShadow = ''
    divStyle.height = inputStyle.height
    divStyle.width = inputStyle.width
  }

  divStyle.display = 'flex-root'
  divStyle.flexDirection = 'column'

  /*
  Styles.inputStyle.width = '100%' //  divStyle.width
  
  if (This.prop.Image.length > 0) {
    Styles.inputStyle.boxShadow = ''
    Styles.style.height = Styles.inputStyle.height
    Styles.style.width = Styles.inputStyle.width
  }
*/
  This.afterMounted()
  // console.log('Init imgButton Name=', props.prop.Name, 'Src=', props.prop.Image, 'props.Registro=', props.Registro)
})

const middleClick = () => {
  // console.log('middleClick')
  if (This.Form && This.Form.translateContainer)
    This.Form.translateContainer.open(ref(This))
}

onUnmounted(async () => {
  if (This.onUnmounted) await This.onUnmounted() //  console.log('ComboBox Desmontado onUnMounted', This.prop.Name, This.onUnmounted)
})

/*
const handler = (event) => {
  if (event.which === 1) {
    //if (This.Form)
    //  This.Form.translateContainer.open(ref(This))
  }
  event.preventDefault();
}

*/
</script>

<style scoped>
button,
a,
[role="button"] {
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;
  /* Opcional: quita el recuadro azul de Chrome al tocar */
}
</style>
