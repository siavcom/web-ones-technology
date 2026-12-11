<template>
  <!--Se necesita el siguiente div para que funcione el siguiente v-show
     28/Jun/2026 .-Se quita el spqm y se cambia por <div style="display: inline-block;"
                  el display inline-block permite que los elementos que contiene el div, parreczcan seguidos de el
    -->
  <div :style="Styles.style" :id="Id + '_component'" class=" divi inputDivi edit edit_class1"
    :title="This.prop.ToolTipText" v-show="This.prop.Visible" @click.middle.stop="middleClick()">
    <span :id="Id + '_label'" class="etiqueta edit edit_class2" v-if="prop.Caption.length > 0"
      :style="Styles.captionStyle">{{
        prop.Caption }}
    </span>


    <!--input :id="Id" v-if="propType == 'number'" class="number" type="text" inputmode="numeric" :style=Styles.inputStyle
      ref="Ref" :disabled="This.prop.Disabled" :min="prop.Min" :max="prop.Max" v-model.trim="currentValue[focusIn]"
      :readonly="This.prop.ReadOnly || onlyRead" :placeholder="prop.Placeholder" :tabindex="prop.TabIndex"
      onkeypress='return  event.charCode== 45 || event.charCode== 46 || event.charCode== 43 || (event.charCode >= 48 && event.charCode <= 57)'
      @focusout="lostFocus" @focus="onFocus" @keydown="keyDown" -->

    <input :id="Id" v-if="propType == 'number'" class="number edit edit_class3" ref="Ref" :style=Styles.inputStyle
      type="text" v-model.trim="Value" :readonly="This.prop.ReadOnly || onlyRead" :disabled="This.prop.Disabled"
      :placeholder="prop.Placeholder" :tabindex="prop.TabIndex" @focusout="lostFocus" @focus="onFocus"
      @keydown="keyDown" v-imask="maskOptions" @accept="onAccept" @init="onInit">

    <!--v-on:keyup.63="clickHelp()" v-on:keyup.13="keyDown"   currentValue[focusIn]

      v-on:keyup.backspace="keyDown" v-on:keyup.delete="keyDown" v-on:keyup.down="keyDown" v-on:keyup.up="keyDown"
      @input.self="onInput" @keydown.delete="keyDown" -->

    <!-- @input.self="onInput"   @click.capture="onClick"
        
      onkeypress='return  event.charCode== 45 || event.charCode== 46 || event.charCode== 43 || (event.charCode >= 48 && event.charCode <= 57)'
      @focusout="lostFocus" @focus="onFocus" @keydown="keyDown" v-on:keyup.63="clickHelp()"
      @click.middle.stop="middleClick()" v-on:keyup.delete="key = 127" v-on:keyup.13="key = 13"
      v-on:keyup.backspace="key = 8"
    v-maska="maska" @maska="onMaska"
      key != 45 && key != 46 && key != 43) && (key < 48 || key > 57)
    v-on:keyup.enter="clickReturn()" 
        v-maska="maska" @maska="onMaska" data-maska-reversed
      :data-maska-number-fraction="props.prop.Decimals" data-maska-number-unsigned
      
    -->
    <!--spinner-->

    <input :id="Id" v-else-if="propType == 'spinner'" class="number edit edit_class3" type="number"
      :style=Styles.inputStyle ref="Ref" :disabled="This.prop.Disabled" :min="prop.Min" :max="prop.Max"
      v-model="This.prop.Value" :maxlength="MaxLength" :step="This.prop.Step" :readonly="This.prop.ReadOnly || onlyRead"
      :tabindex="prop.TabIndex" @keydown="keyDown" @focusout="lostFocus" @focus="onFocus" @input="emitValue(false)">
    <!--v-on:keyup.13="keyDown" v-on:keyup.backspace="keyDown" v-on:keyup.delete="keyDown" v-on:keyup.down="keyDown"
      v-on:keyup.up="keyDown" v-on:keyup.63="clickHelp()"-->
    <!--v-on:keyup.enter="clickReturn()"  @click.capture="onClick" -->
    <!--textArea -->
    <!--spam :id="Id" v-else-if="propType == 'textarea'" :style=Styles.inputStyle-->
    <textarea :id="Id + '_textarea'" class="textArea edit edit_class3" v-else-if="propType == 'textarea'" ref="Ref"
      spellcheck="false" :style=Styles.inputStyle v-model="Value" :readonly="This.prop.ReadOnly || onlyRead"
      :disabled="This.prop.Disabled" :placeholder="prop.Placeholder" :tabindex="prop.TabIndex" type="textArea"
      :rows="This?.prop.Rows || 2" :cols='Styles.inputStyle.cols' @keydown="keyDown" @focus="onFocus"
      @focusout="lostFocus"></textarea>
    <!--v-on:keyup.13="keyDown"
      v-on:keyup.backspace="keyDown" v-on:keyup.delete="keyDown" v-on:keyup.down="keyDown" v-on:keyup.up="keyDown"
      @keydown.delete="keyDown"  -->
    <!--/spam-->
    <!--fecha v-model="currentValue[1]"  v-model="currentDate" se utiliza el value para que con emit funcione-->
    <!--div v-else-if="propType.slice(0, 4) == 'date'"-->
    <input :id="Id" v-else-if="propType == 'date' || propType == 'datetime'" class="date edit edit_class3" ref="Ref"
      :style=Styles.inputStyle :type="propType == 'datetime' ? 'datetime-local' : 'date'" :min="prop.Min"
      :max="prop.Max" v-model="currentDate" :disabled="This.prop.Disabled" :readonly="This.prop.ReadOnly || onlyRead"
      :tabindex="prop.TabIndex" @focus="onFocus" @focusout="lostFocus" @keydown="keyDown">
    <!-- v-on:keyup.63="clickHelp()"  v-on:keyup.13="keyDown" v-on:keyup.backspace="keyDown" v-on:keyup.delete="keyDown" v-on:keyup.down="keyDown"
      v-on:keyup.up="keyDown" @keydown.delete="keyDown"-->
    <!--v-on:keyup.enter="clickReturn()" -->
    <!--input v-show="focusIn == 0" class="text" :style=Styles.inputStyle type="text" v-model="displayDate"
          :readonly="true" :placeholder="prop.Placeholder" @focus="onFocus"-->
    <!--/div-->
    <div :id="Id" class='json edit edit_class4' v-else-if="propType == 'json'" ref="Ref" :style=Styles.style>
      <!--span  v-if="currentJson[comp][data].type=='label'">{{ currentJson[comp][data].value + " " }}</span>
                <input v-if="currentJson[comp][data].type==!label"
                  v-model="currentJson[comp][data].value" :type="currentJson[comp][data].type" -->

      <!--TransitionGroup name='detailJson' tag="div"-->
      <!--details-->
      <div :id="Id + '_detail_' + key" v-for="(comp, index, key) in compJson" key:='index' open='true'
        class='json edit edit_class5'>
        <!--summary :id="Id" :style="{ fontWeight: 'bold', height: Styles.inputStyle.height }" :key='index'-->
        <label class='json edit edit_class6'>{{ comp.label }}
        </label>
        <!--/summary-->
        <input :id="Id + '_json_input' + key" v-model="comp.value" :type="comp.type ? comp.type : 'text'"
          :readonly="comp.readOnly || This.prop.ReadOnly ? true : false"
          :disabled="comp.disabled || This.prop.Disabled ? true : false"
          :style="comp.style ? comp.style : { width: 'auto', height: '13px' }" @focusout="lostFocus" @focus="onFocus"
          class='json edit edit_class7'>

      </div>
      <!--/details-->
      <!--/TransitionGroup-->
    </div>

    <!--   CHECKBOX  
         Disabled se debe activar cuando el checkValue y checkValueParent esten activados 
         checkValue automaticamente cambia de valor cuando se selecciona y con el washer cambiamos el valor This.prop.Value 
         -->

    <input :id="Id" v-else-if="propType == 'checkbox'" class="checkbox edit edit_class8" type="checkbox"
      :style=Styles.inputStyle ref="Ref" :readonly="This.prop.ReadOnly || onlyRead"
      :disabled="This.prop.Disabled || (checkValue && checkValueParent)" :tabindex="prop.TabIndex" v-model="checkValue"
      @focusout="lostFocus" @keydown="keyDown">

    <!--  TEXT   -->
    <input :id="Id" v-else-if="propType == 'time'" class="text time" ref="Ref" :step="This.prop.Step"
      :style=Styles.inputStyle :type="propType" v-model.trim="Value" :readonly="This.prop.ReadOnly || onlyRead"
      :disabled="This.prop.Disabled" :tabindex="prop.TabIndex" @focusout="lostFocus" @focus="onFocus"
      @keydown="keyDown">

    <input :id="Id" v-else class="text edit edit_class8" ref="Ref" spellcheck="false" :style=Styles.inputStyle
      :type="propType" v-model.trim="Value" :readonly="This.prop.ReadOnly || onlyRead" :disabled="This.prop.Disabled"
      :maxlength="MaxLength" :size="prop.MaxLength" :placeholder="prop.Placeholder" :tabindex="prop.TabIndex"
      @focusout="lostFocus" @focus="onFocus" v-maska="maska" @maska="onMaska" @keydown="keyDown">





    <!--v-on:keyup.63="clickHelp()"  @keydown.backspace="keyDown" @keydown.delete="keyDown" @keydown.down="keyDown"
      @keydown.up="keyDown" @keydown.delete="keyDown"  -->
    <!--v-on:keyup.enter="clickReturn()" se quita ya que onFocus es que lo substituye @click.capture="onClick"-->

    <!--/span-->

    <img :id="Id + '_help'"
      v-if="!This.prop.ReadOnly && !This.prop.Disabled && prop.Help && This.prop.InputProp.Visible"
      class='help_icon edit edit_class9' src="/Iconos/svg/lupa.svg" :style=helpStyle @click.prevent="clickHelp()" />
    <small :id="Id + '_error'" class="errorText edit edit_class10" v-show="displayError">{{
      This.prop.ErrorMessage.toString().length >= 1 ?
        This.prop.ErrorMessage
        :
        '--- Invalid Input ---'
    }}</small>

    <!--Compponentes que no estan en bloque-->

    <div class="editText_container edit edit_class11" v-if='This.main.length > 0' :style="containerStyle">
      <component :id="Id + '_component_' + compMain" v-for="(compMain) in This.main" :key="compMain"
        :is="impComponent(This[compMain].prop.BaseClass)" v-model:Value="This[compMain].prop.Value"
        :Registro="props.Registro" :prop="This[compMain].prop" :style="This[compMain].style" class="edit edit_class12">
      </component>
    </div>

    <!--Compponentes en bloque-->
    <div :id="Id + 'componentes_divi_' + key" v-for="(block, key) in This.block" :key="key" class="edit edit_class13">
      <label v-if="block.title && block.prop.Visible" class="edit edit_class14">{{ block.title }}</label>
      <div :id="Id + 'block_' + key" v-if="block.prop.Visible" :style="block.style" class="edit edit_class15">

        <div v-for="(component, key) in block.component" :key="key"
          :id="Id + 'hor_componentes_' + key + component.prop.Name" style="padding-bottom:2px"
          class="edit edit_class16">
          <!--v-bind:Component="ref(Ele)"-->
          <component :id="Id + '_component_' + key + component.prop.Name" :is="impComponent(component.prop.Type)"
            v-model:Value="component.prop.Value" v-model:Status="component.prop.Status" :Registro="props.Registro"
            :prop="component.prop" class="edit edit_class17">
            <!--:style="component.style" :inputStyle="component.inputStyle"
                      @click.capture="component.click()"-->
          </component>
        </div>
      </div>
    </div>

    <!--/Teleport-->
    <!--   :ShowError="This[compMain].prop.ShowError" 
       
    @click.capture="This.eventos.push(This.map+'.' + compMain + '.click()')" 
           @click.capture="This.Form.eventos.push(This[compMain].prop.Map + '.click()')">-->

  </div>
</template>

<script setup lang="ts" vapor>

/*
----------------------------------------------------------------------------------------------
              Killo Soft
 ----------------------------------------------------------------------------------------------
 Autor    	: ElFerBlocks
 Sistema  	: Web-Ones  							Version : 1.0  VUE
 Programa 	: EditBox    		Mnemo   : editText.vue
 Ult.Mod :   11/Marzo/2025 se agrego el siguiente if
 Objeto		: VUE
 Comentarios	: Componente de edicion de texto
 ----------------------------------------------------------------------------------------------
*/

import { vMaska } from "maska/vue"
//import createNumberMask from 'text-mask-addons/dist/createNumberMask';
//import { conformToMask } from 'vue-text-mask';
//import { Money } from "v-money3";
import { IMaskDirective as vImask } from 'vue-imask'
///////////////////////////////////////
// Emits
//////////////////////////////////////

const emit = defineEmits(["update", "update:Value",
  "input:currentValue",  // "input:currentValue[1]",
  "input:currentDate", "input:displayDate",
  "update:checkValue", "update:Valid", "update:Status", 'customChange']) //, "update:displayError", "update:Ref","update:Recno",

///////////////////////////////////////
// Propiedades del componente reactivas
// Notas : 
//  Registro se necesita porque cuando se tiene un  grid con 
//  muchos componentes, c/componente Vue tiene su propio registro,
//  el Recno pertenece al los componentes  de captura  del ThisForm  
////////////////////////////////////
const props = defineProps<{
  Value: string | number | Date;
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
    // Required: true;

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
  style: {};

}>();

const Component = toRef(() => props.prop.This)
const This = Component.value  // falta probar reactividad utilizando Component.value.This

//const Este = props.prop.This

const captionStyle = reactive({ ...This.captionStyle })
const inputStyle = reactive({ ...This.inputStyle })

const divStyle = reactive({ ...This.style })
const containerStyle = reactive({ ...This.containerStyle })

const invalidInputStyle = reactive({ ...This.invalidInputStyle })
const readOnlyInputStyle = reactive({ ...This.readOnlyInputStyle })
const watchCheckValue = ref(false)
let contador = 0
//let RecNumber = 0
const Styles = reactive(
  {
    captionStyle: captionStyle,
    inputStyle: inputStyle,
    style: divStyle,
    //invalidInputStyle: invalidInputStyle
  })



const helpStyle = {
  // position: 'absolute',
  // left: inputStyle.width,
  marginTop: '1px',
  width: '20px',
  maxHeight: '20px',
  paddingLeft: '2px',
  alignContent: 'flex-start'
}

if (props.prop.Help)
  containerStyle.paddingLeft = "2px"

const propType = computed(() => This.prop.Type.toLowerCase().trim())

const Id = This.prop.Name + '_' + Math.floor(Math.random() * 1000).toString() //props.Registro.toString().trim()
This.Id = Id

let thisElement: Element | null    //Elemento DOM
This.prop.htmlId = Id

const Value = ref(props.prop.Value)

const Ref = ref(null) // Se necesita paratener referencia del :ref del componente  ref(props.prop.Ref)
let swHelp = false

// let Help = false

const Status = ref(props.prop.Status);
const ToolTipText = ref(true)
Status.value = 'I'
const Key = ref(props.prop.Key)

var oldVal = ''
const displayError = ref(false) // Se utiliza esta variable para mostrar el error y sea reactiva
const checkValue = ref(false)
const checkValueParent = ref(This.Parent.options && This.Parent.options.length > 0)

const MaxLength = ref(props.prop.MaxLength)
let sw_MaxLength = false
//let sw_emitValue = false

if (Styles.style.zIndex == 0)
  Styles.style.zIndex = 100 - This.prop.TabIndex

const zIndex = Styles.style.zIndex

Styles.inputStyle.zIndex = zIndex

const toolTipTextStyle = { zIndex: zIndex + 20 }
const focusIn = ref(0)   // se utiliza 1 y 0 para poder poner el valor numerico con o sin formato
let firstFocus = false
const currentValue = ref(['', '']) // Arreglo de valor para capturar

const displayDate = ref('') // Valor para ver

const currentDate = ref('') // Valor para capturar

const currentJson = ref({})
const compJson = ref([])

const typeNumber = ref('text');

let KeyPressed = false

const maska = ref({
  mask: props.prop.InputMask,

  tokens: {
    //'!': { pattern: /[0-9a-zA-Z]/, transform: (chr: string) => chr.toUpperCase() },
    // X represents alphanumeric characters 0 - 9, a - z and A - Z
    'X': { pattern: /[0-9a-zA-Z]/ },

    // S represents alphabets a - z and A - Z
    'S': { pattern: /[a-zA-Z]/ },

    // A represents alphabets a - z and A - Z transformed to uppercase
    'A': { pattern: /[0-9a-zA-Z]/, transform: (chr: string) => chr.toUpperCase() }, //uppercase: true },

    // a represents alphabets a - z and A - Z transformed to lowercase
    'a': { pattern: /[0-9a-zA-Z]/, transform: (chr: string) => chr.toLowerCase() },   //lowercase: true },

    '9': { pattern: /[0-9]/ }, // :[0-9]:repeated" 
  }

})

// convierte "!" en "A" en el inpputMask (VFP)
maska.value.mask = maska.value.mask.replace(/!/gi, 'A')

const maskInstance = ref(null)


const maskOptions = reactive({
  mask: Number,
  scale: This.prop.Decimals,         // digits after point
  signed: +(This.prop.Min) < 0 ? true : false,            // allow negative numbers
  thousandsSeparator: ',',  // thousands separator
  padFractionalZeros: true, // pad fractional zeros with zeroes
  normalizeZeros: true,     // append or remove zeros at ends
  radix: '.',               // fractional delimiter
  mapToRadix: ['.'],        // symbols to treat as radix
  min: +This.prop.Min,      // Lower limit constraint
  max: +This.prop.Max,
  expose: true
})


/*
const currencyMask = createNumberMask({
  allowDecimal: true,   // Permite decimales
  decimalLimit: This.prop.Decimals,      // Máximo 4 dígitos después del punto (como en .9999)
  includeThousandsSeparator: true, // Incluye las comas
  thousandsSeparatorSymbol: ',',   // Separador de miles
  decimalSymbol: This.prop.Decimals > 0 ? '.' : '',              // Separador decimal
  allowNegative: false,            // Solo números positivos
  integerLimit: This.prop.IntegerLimit,   // Límite de dígitos enteros (opcional, ej. 999,999)
  prefix: This.prop.Currency, // Símbolo de moneda
  Suffix: This.prop.Suffix
})
*/

var watchPropValue = false

let onlyRead = ref(false)

// para no permitir la campura si esta en proceso
/*const ReadOnly = computed(() => {
  return This.prop.ReadOnly || onlyRead
})
*/
const toNumberStr = async (n: number) => {
  let Style = props.prop.Style
  let Currency = props.prop.Currency
  let MinimumFractionDigits = props.prop.Decimals
  /* if (!Style) Style = 'decimal'
  if (!Currency) Currency = '   '
  if (!MinimumFractionDigits) MinimumFractionDigits = 2*/
  //console.log('textLabel Digits===>',props.Name,props.prop.Decimals,MinimumFractionDigits)

  return new Intl.NumberFormat('en-US', {
    // style: Style,
    // currency: Currency,
    notation: 'standard'
    // Para redondeo
    //maximumFractionDigits: 2,
    //  roundingIncrement: 5,

  }).format(n);
};



/*  position
static	Elements renders in order, as they appear in the document flow. This is default.
absolute	The element is positioned relative to its first positioned (not static) ancestor element
fixed	The element is positioned relative to the browser window
relative	The element is positioned relative to its normal position, so "left:20" adds 20 pixels to the element's LEFT position
sticky	The element is positioned based on the user's scroll position
A sticky element toggles between relative and fixed, depending on the scroll position. It is positioned relative until a given offset position is met in the viewport - then it "sticks" in place (like position:fixed).
 
Note: Not supported in IE/Edge 15 or earlier. Supported in Safari from version 6.1 with a Webkit prefix.
initial	Sets this property to its default value. Read about initial
inherit	Inherits this property from its parent element. Read about inherit
*/

/////////////////////////////////////////////////////////////////////
// emitValue
// Descripcion: emite hacia el componente padre el nuevo valor asignado
/////////////////////////////////////////////////////////////////
const emitValue = async (readCam?: boolean, isValid?: boolean, newValor?: string) => {

  const Type = propType.value

  // false,false,Value
  // console.log('editText emitValue() readCam=', readCam, 'isValid=', isValid, 'Valor=', Valor, 'Value.value=', Value.value)
  const ControlSource = props.prop.ControlSource
  const isControlSource = ControlSource.indexOf(".") + 1;

  //outFocus.value = true
  // let Valor = ''
  let readValid = false
  // console.log('0) editText emitValue() Name=', props.prop.Name, 'Valor=', 'ReadCam=', readCam, 'This.prop.Value=', This.prop.Value, 'ControlSource=', props.prop.ControlSource, 'Recno=', props.Registro)

  if (!readCam) { // En valor viene el valor actual capturado

    // 24/Dic/2024  if (This.Form.prop)
    // 24/Dic/2024   This.Form.prop.Status = 'P'

    if (!watchPropValue) { // Solo se cambia a proceso si no se cambio el valor desde el watch This.prop.Value
      This.prop.Status = 'P'

      // Si no viene del watch This.prop.Value
      Value.value = Type == 'number' || Type == 'checkbox' ? +Value.value : Value.value
      if (!newValor) {
        // console.log('-----------0) editText emitValue() !readCam Name=', props.prop.Name, 'Value=', Value.value, 'This.prop.Value=', This.prop.Value, 'ControlSource=', props.prop.ControlSource, 'Recno=', props.Registro)
        newValor = Value.value
        //newValor = This.prop.Value  // Si viene del watch This.prop.Value
      } else
        newValor = Type == 'number' ? +newValor : newValor

    }

    if (props.Registro > 0 && props.prop.ControlSource && props.prop.ControlSource.length > 2) {
      // console.log('editText update campo=', props.prop.ControlSource, 'Value=', newValor)
      const Recno = props.Registro
      await updateCampo(Type == 'number' ? +newValor : newValor, props.prop.ControlSource, Recno)
      //console.log('----------- 1) editText emitValue() !readCam Name=', props.prop.Name, 'newValor=', newValor)
      // Value.value = Valor
    }
    //console.log('1.0) editText emitValue() Name', props.prop.Name, 'Value=', newValor, 'props.Registro=', props.Registro, 'props.prop.ControlSource=', props.prop.ControlSource)
    // console.log('--------2) editText emitValue() Valid=true update localSQL Name=', props.prop.Name, 'NewValue=', newValor, 'ReadOnly=', This.prop.ReadOnly, 'Disabled=', This.prop.Disabled)
    if (!This.prop.ReadOnly && !This.prop.Disabled) {
      if (Value.value != newValor) {
        Value.value = newValor
      }
      if (Value.value != This.prop.Value) {
        This.prop.Value = Value.value
      }
      //  console.log('--------2.1) editText emitValue() Valid=true update localSQL Name=', props.prop.Name, 'NewValue=', newValor, 'ReadOnly=', This.prop.ReadOnly, 'Disabled=', This.prop.Disabled)

      // if (Value.value != This.prop.Value)  // 14/Mar/2025
      //   This.prop.Value = Value.value // 14/Mar/2025

      emit("update:Value", Value.value); // actualiza el valor Value en el componente padre
      emit("update"); // actualiza el valor Value en el componente padre
      if (Type == 'spinner' || Type == 'checkbox')
        await This.interactiveChange()

      // console.log('-----------2) editText emitValue() !readCam Name=', props.prop.Name, 'This.prop.Value=', This.prop.Value, 'Value.value=', Value.value)

      if (isValid == undefined)
        isValid = false

      if (!isValid) {

        //console.clear()
        //console.log('3.3) editText emitValue() Valid=false update localSQL Name=', props.prop.Name, 'Value=', Value.value, 'This.prop.Value=', This.prop.Value)

        const newValue = This.prop.Value
        //This.prop.Valid = false
        if (!This.prop.ReadOnly) {
          if (!await This.valid()) {
            This.prop.Valid = false
            //if (This.prop.Valid)
            //  This.prop.Valid = false

            displayError.value = true
            This.prop.ShowError = true

            setTimeout(() => {
              displayError.value = false
              This.prop.ShowError = false
            }, 5000)

            ValidStyle()
            if (Type == 'checkbox')
              checkValue.value = This.prop.Value == 1 ? true : false
            This.prop.Status = 'A'
            return

          } else
            if (!This.prop.Valid)
              This.prop.Valid = true
        }
        This.prop.Status = 'A'
        This.prop.Valid = true
        //   console.log('3.3.0.2) editText emitValue() Valid=', This.prop.Valid)
        // 13/Marzo/2025 Si en el valid cambio el valor se sale para que con el watch prop.Value se actualice el valor
        if (newValue != This.prop.Value)
          return
      }

      // console.log('3.4) editText emitValue() Valid=true update localSQL Name=', props.prop.Name, 'Value=', Value.value, 'This.prop.Value=', This.prop.Value)

      This.prop.Status = 'A'
      //2/Sep/2025  Status.value = 'A'
      //2/Sep/2025  emit("update:Status", 'A')
      //     console.log('--------------------------------------3) editText emitValue() Name=', props.prop.Name, 'Value=', Value.value, 'This.prop.Value=', This.prop.Value)

    }
    else
      This.prop.Valid = true // si es ReadOnly o Disabled
    //  displayError.value = false

    // Reasigamos valor de Value
    if (Value.value != newValor)
      Value.value = newValor
    /*
        Status.value = 'A'  // se necesita para que el watch padre funcione
        emit("update:Status", 'A'); // actualiza el valor Status en el componente padre
        This.prop.Status = 'A'
    */

  }
  else {  // Si hay lectura de campo
    //  console.log('editText emitValue() 1) readCam Name=', props.prop.Name, 'Valor=', 'prop:value=', This.prop.Value)
    //    This.prop.Valid = true

    if (props.Registro == 0 || ControlSource.length == 0) { // limpia value

      if (ControlSource.length > 0 || props.prop.Value == null) {

        switch (Type) {
          case 'number':
            Value.value = 0
            break;
          case 'checkbox':
            Value.value = 0
            checkValue.value = false
            break;
          case 'date':
            Value.value = '1900-01-01' //T00:00:00'
            break;
          case 'datetime':
            Value.value = '1900-01-01T00:00:00'
            break;
          default:
            Value.value = ''
        }
        console.log('1) editText Name=', This.prop.Name, ' Type=', Type, 'Value=', props.prop.Value, This.prop.Value)


      } else {
        Value.value = props.prop.Value // asignamos valor al Value.value
        console.log('2) editText Name=', This.prop.Name, ' Type=', Type, 'Value=', props.prop.Value, This.prop.Value)

      }

    }
    else {
      // leemos valor 

      // console.log('1.1) editText emitValue !RaedName=', props.prop.Name, props.prop.ControlSource, '!isValid=', isValid, 'Value=', Value.value)

      let sw_dat = false

      if (isControlSource > 1) {  // hay controlSource

        //console.log('editText readCampo ',props.prop.ControlSource,'Registro=',props.Registro,'Value=',Value.value,currentValue.value[1])
        const Recno = props.Registro

        if (Recno == 0)
          return

        const data = await readCampo(ControlSource, Recno)

        for (const campo in data) {

          if (campo != 'key_pri') {
            sw_dat = true
            // This.prop.Valid = true

            if (Type == 'number')
              Value.value = +data[campo] // se regresaraq el valor con emi al v-model:Value
            else
              Value.value = data[campo] // se regresaraq el valor con emi al v-model:Value

            console.log('2.1) editText emitValue Readampo Name=', props.prop.Name, props.prop.ControlSource, '!isValid=', isValid, 'Value=', Value.value)

            if (!isValid) {
              readValid = true
            }

          } else {

            This.prop.Valid = data.key_pri > 0 ? true : false
            console.log('2) emitValue editText  Name=', This.prop.Name, 'This.prop.Valid = ', This.prop.Valid)
            /*  se quito 23/Feb/2026
                        if (data.key_pri > 0)
                          This.prop.Valid = true
                        else
                          This.prop.Valid = false
                        */

          }
        }
        //  console.log('>>>>>2.0.1)  editText emitValue() readCam Name=', props.prop.Name, 'recno=', Recno, 'Value', Value.value)

      }
      if (!sw_dat && isControlSource > 1) { // No encontro dato

        switch (Type) {
          case 'number':
            Value.value = 0

            break;
          case 'checkbox':
            Value.value = 0
            checkValue.value = false
            break;
          case 'date':
            Value.value = '1900-01-01' //'T00:00:00'
            break;
          case 'datetime':
            Value.value = '1900-01-01T00:00:00'
            break;
          default:
            Value.value = ''

        }
      }
    }

  } // Fin lectura de campo

  //console.log('>>>>>2.2.5) editText emitValue Name=', props.prop.Name, props.prop.ControlSource, '!isValid=', isValid, 'Value=', Value.value, 'Recno=', props.Registro)
  switch (Type) {
    case 'number':
      if (Value.value == null)
        Value.value = 0
      /*
            currentValue.value[1] = +Value.value //.toString().trim() // Captura
            currentValue.value[0] = await numberFormat(Value.value, props.prop.Currency, props.prop.MaxLength, props.prop.Decimals)
      */
      emit("input:currentValue")   //, currentValue.value[0]); // actualiza el valor Value en el componente padre
      break;
    case 'checkbox':
      //  checkValue.value = Value.value == 1 ? true : false
      //await This.interactiveChange()

      let check = Value.value == 0 ? false : true
      if (checkValue.value != check) {
        checkValue.value = check
        // console.log('emitValue editText checkbox Name', props.prop.Name, 'Value=', Value.value, 'checkValue=', checkValue.value)
        if (checkValue.value != This.prop.Value)
          emit("update:checkValue", checkValue)
      }
      break;

    case 'json':
      //  checkValue.value = Value.value == 1 ? true : false
      //await This.interactiveChange()
      compJson.value = []
      // console.log('editText Json Name', props.prop.Name, 'Value=', Value.value)
      if (Value.value != null && Value.value.trim().length > 5) {
        try {
          currentJson.value = JSON.parse(Value.value)
          // console.log('editText Json Name', props.prop.Name, 'currentJson Value=', currentJson.value)

        } catch (error) {
          await MessageBox('Error Invalid Json  :' + Value.value, 16, 'Error')
          currentJson.value = []
        }
      }

      for (const comp in currentJson.value)
        compJson.value.push(currentJson.value[comp])

      break;

    case 'date':
      // console.log('1)**** editTexteditText emitValue() Name D', props.prop.ControlSource, 'Value=', Value.value)
      if (Value.value == '' || Value.value == null)
        Value.value = '1900-01-01'
      // console.log('editText emitValue() Date Name ', props.prop.Name, 'Value=', Value.value)
      if (Value.value.length > 10)
        Value.value = Value.value.slice(0, 10) //+ 'T00:00:00'

      displayDate.value = new Date(Value.value).toDateString()
      // console.log('2)**** editText emitValue() Date Name ', props.prop.Name, 'displayDate.value=', displayDate.value)
      currentDate.value = await stringToDate(Value.value)
      // console.log('editText emitValue() Date Name ', props.prop.Name, 'CurrentDAte=', currentDate.value, 'Value=', Value.value)

      nextTick(function () {
        emit("input:displayDate", displayDate); // actualiza el valor Value en el componente padre
        emit("input:currentDate", currentDate); // actualiza el valor Value en el componente padre

      })
      break;

    case 'datetime':
      //  console.log('editText emitValue() Time Name ', props.prop.ControlSource, 'Valor=', Valor, 'Value=', Value.value)
      if (Value.value == '' || Value.value == null)
        Value.value = '1900-01-01T00:00:00'

      // console.log('datetime editText emitValue() Time Name ', props.prop.Name, 'Value=', Value.value)
      if (typeof Value.value === 'string') {
        Value.value = Value.value.slice(0, 16)
      }

      displayDate.value = new Date(Value.value)
      currentDate.value = await stringToTime(Value.value) //Value.value.slice(0, 19)

      nextTick(function () {
        emit("input:displayDate", displayDate); // actualiza el valor Value en el componente padre
        emit("input:currentDate", currentDate); // actualiza el valor Value en el componente padre

      })

      break;
    default:
      if (Value.value == null)
        Value.value = ''
    //  console.log('2.2.1) editText emitValue Name=', props.prop.Name, props.prop.ControlSource, '!isValid=', isValid, 'Value=', Value.value)

  }

  // dato valido para que el watch de This.prop.Value no se active
  if (This.prop.Valid)
    This.prop.Status = 'A'

  /* 18/Feb/2026 se prueba sw_emitValue=false
    if (!This.prop.ReadOnly && !This.prop.Disabled)
      sw_emitValue = true
    else
      sw_emitValue = false
  */
  //No quitarlo emite un update en el componente padre
  emit("update:Value", Value.value); // actualiza el valor Value en el componente padre

  if (This.onChangeValue) { // emite el evento cuando cambia de valor

    await This.onChangeValue(ref(Styles))
  }

  // })
  ToolTipText.value = true  // Activamos el ToolTipText

  Status.value = 'A'  // se necesita para que el watch padre funcione
  //2/Sep/2025   emit("update:Status", 'A'); // actualiza el valor Status en el componente padre
  This.prop.Status = 'A'

  if (Type == 'number') {
    oldVal = This.prop.Value.toString()
  } else
    oldVal = This.prop.Value
  return
}

/*
/////////////////////////////////////////////////////////////////////
// Numeros
// Descripcion: Cuando pierda el foco el componente , actualizamo el valor en cursor local
/////////////////////////////////////////////////////////////////
const Numeros = async ($event: { data: { toString: () => any; }; }) => {

  let stringValue = $event.data.toString()
  //x =x.replace(/\D/g, '') 
  //Value.value.split('/\D/g').join('');
  //
  let regex = /^\d*(\.\d{1,2})?$/

  //console.log('Numeros Value ====>', Value.value)

  if (!stringValue.match(regex)) {
    let Valor = Value.value
    // console.log('Numeros Not match ====>', Value.value, Valor)

    //   Value.value = oldVal

  }
  else {

    // Value.value=+(Valor)

    oldVal = Value.value

  }

}

*/

// 1. Se ejecuta cuando el input se inicializa. Aquí asignamos el valor inicial.
const onInit = (e) => {

  console.log('onInit', e)
  maskInstance.value = e.detail;
  if (props.prop.Value !== null && props.prop.Value !== undefined) {
    maskInstance.value.typedValue = props.prop.Value;
  }
};

const onAccept = (e: any) => {
  const maskRef = e.detail;
  // Guardamos la instancia de IMask si no la teníamos mapeada
  if (!maskInstance.value) {
    maskInstance.value = maskRef;

    // Si el padre envió un valor inicial válido, se lo inyectamos a la fuerza
    if (Value.value !== null && Value.value !== undefined) {
      maskInstance.value.typedValue = Value.value
    }
  }

  if (Number.isNaN(Value.value) || Value.value == null) {
    Value.value = 0
  }

  // console.log('Fin ) onAccept  maskInstance.value', maskInstance.value, 'Value', Value.value)

  // Notificamos el número limpio (Number) de vuelta al componente padre
  //  emit('update:modelValue', maskRef.typedValue);
};

/////////////////////////////////////////////////////////////////////
// lostFocus
// Descripcion: Cuando pierda el foco el componente , actualizamo el valor en cursor local
/////////////////////////////////////////////////////////////////
const lostFocus = async (fromReturn: number) => {
  //console.log('1) lostFocus', This.prop.Name, 'ReadOnly=', This.prop.ReadOnly, 'Disabled=', This.prop.Disabled)

  if (This.prop.ReadOnly) {
    return
  }

  // This.prop.Value = Value.value
  console.log('1.1) lostFocus', This.prop.Name, 'Value=', Value.value)

  await asignaValue()
  // sw_emitValue = false 19/Feb/2026
  if (This.prop.Valid)
    focusIn.value = 0 // Perdio el foco

  if (fromReturn && fromReturn > 0) {
    console.log('2) lostFocus fromReturn', This.prop.Name)
    return nextElement() //clickReturn()
  }
}

const asignaValue = async (new_val?: any) => {
  /*
    if (This.prop.Name == 'ndo_doc') {
      console.log('1.1) lostFocus', This.prop.Name, 'Value=', Value.value)
      debugger
  
    }
  */
  const Type = propType.value

  This.prop.Status = 'P'
  if (Type == 'number') {
    if (typeof Value.value === 'string') {
      Value.value = +Value.value.replaceAll(',', '').replace(This.prop.Currency, '')
    }

    /* 27/May/2022
      typeNumber.value = 'text';
      console.log('asignaValue editText Name', This.prop.Name, 'Value=', Value.value, 'currentValue=', currentValue.value[0], currentValue.value[1])
  
      const valor = +currentValue.value[1]  // 13/Ene/2024
      if (isNaN(valor))
        currentValue.value[1] = 0
      // console.log('1) asignaValue editText Name', This.prop.Name, 'Value=', Value.value, 'currentValue=', currentValue.value[0], currentValue.value[1])
  
      Value.value = +currentValue.value[1]  //13/Ene/2024
     
  */

    /*
    if (Value.value < +This.prop.Min)
        This.prop.Valid = false
  
      if (Value.value > +This.prop.Max)
  
        This.prop.Valid = false
  */


    //  console.log('2) asignaValue editText Name', This.prop.Name, 'Value=', Value.value, 'currentValue=', currentValue.value[0], currentValue.value[1])

  }

  if (Type == 'time') {
    //This.prop.Value = await dateToString(currentDate.value)
    Value.value = Value.value.slice(0, 8).trim() // 00:00:00
    if (Value.value.length < 8) {
      Value.value = Value.value + ':00'
    }

  }


  if (Type == 'date') {
    //This.prop.Value = await dateToString(currentDate.value)
    if (currentDate.value < props.prop.Min) {
      currentDate.value = props.prop.Min
      This.prop.Valid = false
    }
    if (currentDate.value > props.prop.Max) {
      currentDate.value = props.prop.Max
      This.prop.Valid = false
    }

    Value.value = await dateToString(currentDate.value)
  }

  if (Type == 'datetime') {
    //This.prop.Value = await dateToString(currentDate.value)

    if (currentDate.value < props.prop.Min) {
      currentDate.value = props.prop.Min
      This.prop.Valid = false

    }
    if (currentDate.value > props.prop.Max) {
      currentDate.value = props.prop.Max
      This.prop.Valid = false
    }

    Value.value = currentDate.value.slice(0, 16)

  }

  if (Type == 'json') {
    Value.value = await JSON.stringify(currentJson.value)
  }

  if (Type == 'text') {
    if (This.style.textTransform == 'uppercase')
      Value.value = Value.value.toUpperCase()

    if (This.style.textTransform == 'lowercase')
      Value.value = Value.value.toLowerCase()
  }

  //console.log('1.1) lostFocus', This.prop.Name, 'ReadOnly=', This.prop.ReadOnly, 'Disabled=', This.prop.Disabled)
  if (new_val)
    await emitValue(false, true, new_val)
  else
    await emitValue() ///se puso await

};

const clickCheckBox = () => {

  if (This.prop.ReadOnly == true)
    return

  This.prop.Value = checkValue.value ? 0 : 1
  // console.log('clickCheckBox editText Name', This.prop.Name, 'Value=', This.prop.Value)

  This.click()

}

const handleBeforeInput = (event) => {
  // Access the native InputEvent properties (e.g., data, inputType)
  console.log('beforeinput event triggered:', event.data, event.inputType);

  // Example: Prevent the letter 'a' from being entered
  if (event.data && event.data.toLowerCase() === 'a') {
    event.preventDefault(); // Prevents the DOM modification
    //this.statusMessage = 'The letter "a" is blocked!';
    console.log('The letter "a" is blocked!');
  }

}

/////////////////////////////////////////////////////////////////////
// KeyPress
// Descripcion: Cada tecla que se presiona en el input
/////////////////////////////////////////////////////////////////

const keyDown = ($event: { charCode: number; preventDefault: () => void; keycode: number; charCod: number; }
  /*  
  $event: {
    charCode: number;
    preventDefault: () => void;
    keycode: number; charCod: number;
  
  }*/
) => {

  KeyPressed = true

  // console.log('1) >>>>>KeyPress===>', $event, +$event.keyCode)
  const char = +$event.keyCode
  const key = $event.key
  const Type = propType.value
  // console.log('char', char, 'key', key)
  if (key == 'Tab' || char == 13) {
    console.log('Tab or Enter pressed Name', This.prop.Name, 'Value=', Value.value)
    return
  }
  console.log('EditText  This.prop.Valid = false  Name=', This.prop.Name,)
  This.prop.Valid = false // comenzo a teclear. Apagamos validacion
  if (displayError.value) {
    displayError.value = false
    if (This.prop.ShowError)
      This.prop.ShowError = false
  }

  // oprimió ? (help)
  if ((Type == 'text' || Type == 'number') && key == '?') { // '?'
    //console.log('1) Help KeyPres==>', $event.charCode)
    //$event.preventDefault()
    clickHelp()
    $event.keycode = 0;
    return $event.keycode;
  }

  // new KeyboardEvent('keydown', {
  if (Type != 'textarea' && $event.charCode == 13) { //|| // Return
    return lostFocus(1)

  }
  // caracteres permitido en input numero

  if (This.prop.Status != 'P')
    This.prop.Status = 'P'

  Key.value = char
  This.prop.Key = char
  /*
    if (Type == 'number') {
      const cha = String.fromCharCode(This.prop.Key) // obtiene el caracter
      console.log('onMaska keyDown char=', cha)
      const valueText = Value.value.toString()
  
      const pos = valueText.indexOf('.')
      if (cha == '.' && pos > 0)
        return
     
    }
  
  */

  This.keyPress(char)
  // console.log('3)>>>>>KeyDown===>', char, 'Type=', Type, 'Value=', Value.value)

}

/////////////////////////////////////////////
// Busca el siguiente elemento a seleccionar
/////////////////////////////////////////////
const nextElement = async () => {  //clickReturn
  console.log('1) nextElement Name', This.prop.Name)

  if (Object.keys(This.Parent).length === 0) // si el elemento padre no tiene elementos
    return

  console.log('2) nextElement Name estatus=', This.Parent.estatus)
  This.prop.Status = 'A'
  await Delay(40)

  const TabIndex = This.prop.TabIndex
  let lastIndex = 9999999
  /*
    if (This.Parent.BaseClass == "grid") {
      const grid = This.Parent
  
      for (const element in grid.elements) {
        const Tab = This.Form[element].prop.TabIndex
        if (This.prop.Name != element && Tab > TabIndex && Tab < lastIndex
          && !This.Parent[element].prop.ReadOnly && !This.Parent[element].prop.Disabled
        ) {
          lastIndex = Tab
          //nextFocus = This.Parent[element].prop.htmlId
          console.log('Grid Siguiente elemento', This.prop.Name, 'nextFocus=', element)
  
          This.Parent[element].prop.Focus = true
          return
  
        }
      }
  
      return
    }
  */

  for (const element in This.Parent.estatus) {
    //  console.log('Parent elemento', element)
    if (!This.Parent[element]) continue

    const Tab = This.Parent[element].prop.TabIndex

    if (This.prop.Name != element && Tab > TabIndex && Tab < lastIndex) {
      lastIndex = Tab
      console.log('Parent Siguiente elemento', This.prop.Name, 'nextFocus=', element)
      //   This.prop.Disabled = Disabled
      if (This.Parent[element].prop.Visible == true) {
        This.Parent[element].prop.Focus = true

        return
      }
    }

  }
  /*
  const Disabled = This.prop.Disabled
 
  This.prop.Disabled = true
  Delay(10)
  This.prop.Disabled = Disabled
*/
  return

}

/**
 * Agrega el evento click al array de eventos del form
 * @return {void}
 */
/*
const onClick = () => {
  onFocus()
  //This.Form.eventos.push(This.prop.Map + '.click()')
 
}
*/
////////////////////////////////////////////////////////////////////
// onFocus
// Descripcion: Cuando se cambie el valor del componente template (Value.value con el teclado),
//              tenemos que emitir hacia el padre el valor capturado (Value.value) y ejecutar el update
// Obs: el when() se llama desde el coponente parent 
// Params: Si se utiliza un parametro, el parametro es el objeto html que lo emitio
/////////////////////////////////////////////////////////////////
const onFocus = async () => {
  if (This.prop.ReadOnly) {
    return nextElement()
  }
  ToolTipText.value = false  // apaga tooltip
  //console.clear()
  //console.log('1) onFocus', This.prop.Name, 'firstFocus=', firstFocus)
  // Es su primer focus
  onlyRead.value = false
  if (firstFocus == false) {  // Primer focus

    if (!await ChecaStatus()) { // si algun estatus de algun componente esta en Proceso
      firstFocus = true
      onlyRead.value = true // Pone por mientras solo de lectura
      return
    }
  }
  onlyRead.value = false // No permite captura de datos
  firstFocus = false
  /*
    if (swHelp) {  // se llamo desde el help
      focusIn.value = 0
      This.prop.ReadOnly = !await This.when()
      onlyRead.value = false // Permitimos captura
      if (This.prop.ReadOnly)
        nextElement()
      return
    }
  */
  if (This.prop.ReadOnly)
    return nextElement()

  if (This.beforeWhen)
    await This.beforeWhen()

  //console.log('2) onFocus', This.prop.Name)

  const Type = propType.value
  if (Type != 'checkbox')
    Styles.inputStyle.background = This.inputStyle.background

  This.prop.Focus = false
  This.prop.First = false

  //  displayError.value = false

  const ControlSource = props.prop.ControlSource
  const pos = ControlSource.indexOf(".") + 1;

  // Calcula la longitud maxima
  // console.log('3) ======>editText onFocus Name=', This.prop.Name)
  if (pos > 1 && !sw_MaxLength) {
    sw_MaxLength = true
    const campo = ControlSource.slice(pos).trim(); // obtenemos el nombre del campo
    const tabla = ControlSource.slice(0, pos - 1).trim(); // obtenemos el nombre de la vista (queda hasta el punto)
    let lon_campo = This.prop.Value.length
    if (View[tabla] && View[tabla].est_tabla) {

      if (!View[tabla].est_tabla[campo]) {
        console.error('editText onFocus() Error: No se encontro el campo', campo, 'en la vista', tabla)
        onlyRead.value = false
        return
      }
      lon_campo = View[tabla].est_tabla[campo].lon_dat
      if (View[tabla].est_tabla[campo].tip_cam == 'STRING' && lon_campo < MaxLength.value) {

        MaxLength.value = lon_campo
      }
    }
  }

  // El displayError se apaga en el keyDown cuando es un input text, number o date 
  if ((Type == 'json' || Type == 'checkbox') && displayError.value) {
    displayError.value = false
    if (This.prop.ShowError)
      This.prop.ShowError = false
  }

  // emit("update:Value", Value.value)
  // sw_emitValue = false 19/Feb/2026
  // This.prop.Valid = true

  This.prop.ReadOnly = !await This.when()
  onlyRead.value = false // Permitimos captura

  if (This.prop.ReadOnly) {
    console.log('7) Next Element ======>editText onFocus valid nextFocus Name=', This.prop.Name)
    nextElement()
    return
  }

  if (This.Parent.prop.BaseClass == "grid")
    This.Parent.Column = This.prop.Name

  focusIn.value = 1  // cambia el valor en el input number 
  console.log('7-fin) Fin ======>editText onFocus Name=', This.prop.Name, 'This.Parent.Column=', This.Parent.Column)
}

//////////////////////////////////////////////////////////////////////
// clickHelp : Se pide ayuda del usuario para encontrar un valor
//////////////////////////////////////////////////////////////////////
const clickHelp = async () => {
  Value.value = ''
  if (!await ChecaStatus())
    return

  This.prop.ReadOnly = !await This.when()
  if (This.prop.ReadOnly)
    return nextElement()
  //This.prop.Valid = true
  displayError.value = false
  This.prop.ShowError = false
  This.prop.Valid = true

  This.help.open()
  focusIn.value = 0

}

//////////////////////////////////////////////////////////////////////
// select : Se hace el foco y se selecciona el input
// Obs: se llama desde el template
//////////////////////////////////////////////////////////////////////
const select = async () => {
  // console.log('editText select Name=', This.prop.Name, 'thisElement=', thisElement)
  onlyRead.value = false
  This.prop.Focus = false
  console.trace('select', This.prop.Name)
  if (!thisElement) // No hay elemento
    return

  if (thisElement.focus)
    thisElement.focus();  // setSelectionRange(selectionStart, selectionEnd, selectionDirection)
  else
    thisElement.select();  // setSelectionRange(selectionStart, selectionEnd, selectionDirection)

  if (firstFocus)
    onFocus()


  //thisElement.select();  // setSelectionRange(selectionStart, selectionEnd, selectionDirection)
  /*
    setTimeout(function () {
      //thisElement.focus({ focusVisible: true });
      if (thisElement.select)
        thisElement.select();  // setSelectionRange(selectionStart, selectionEnd, selectionDirection)
    }, 100);
  */
  //})
  return

}

////////////////////////////////////////
// Watchers : Triggers de templates
// Descripcion : Cuando cambia el Value de la propiedad del ControlSource, asigna el Value de
//                la vista a la propiedad de Value de la propiedad
// Notas : Si se tiene en props, se tiene que vigilar el cambio de props.prop.Value

/////////////////////////////////////////////////////////////////////
// change This.prop.ShowError
/////////////////////////////////////////////////////////////////
watch(
  () => This.prop.ShowError,
  () => {
    if (!This.prop.ShowError && displayError.value)
      displayError.value = false
    console.log('Component=', This.prop.Name, 'displayError=', displayError.value)
  },
  { deep: false }
);

watch(
  () => This.prop.InputMask,
  () => {
    maska.value.mask = This.prop.InputMask.replace(/!/gi, 'A')
  },
  { deep: false }
);

/////////////////////////////////////////////////////////////////////
// change This.prop.Enabled
/////////////////////////////////////////////////////////////////
watch(
  () => This.prop.Enabled,
  () => {
    if (This.prop.Disabled != !This.prop.Enabled)
      This.prop.Disabled = !This.prop.Enabled

  },
  { deep: false }
);

/////////////////////////////////////////////////////////////////////
// change This.prop.ShowError
/////////////////////////////////////////////////////////////////
watch(
  () => This.prop.nextFocus,
  () => {
    console.log('editText watch prop.NextFocus', This.prop.Name, This.prop.nextFocus)
    if (This.prop.nextFocus) {
      This.prop.nextFocus = false
      nextElement()

    }
  },
  { deep: false }
);

/////////////////////////////////////////////////////////////////////
// change checkValue.value
/////////////////////////////////////////////////////////////////
watch(
  () => checkValue.value, //props.prop.Value, //Value.value,
  async (new_val: any, old_val: any) => {


    //    24/Ags/2026 .- Se quita 
    //    if (watchCheckValue.value) {
    //           return
    //    }
    //   
    //   
    //   watchCheckValue.value = true 
    //   
    //   

    if (watchPropValue)
      return

    // console.log('1) watchCheckValue ReadOnly=', This.prop.ReadOnly)
    await onFocus()

    // console.log('2) watchCheckValue ReadOnly=', This.prop.ReadOnly)
    if (This.prop.ReadOnly) {

      if (new_val != old_val) {
        await emitValue(true)
      }


      // watchCheckValue.value = false 24/Ags/2026

      return
    }

    if (new_val != old_val) {

      This.prop.Value = new_val == true ? 1 : 0
      This.click()

      /*      if (!checkValue.value) {
              Styles.inputStyle.backgroundColor = '#f2f2f2'
              Styles.inputStyle.background = 'radial - gradient(circle at center, #f2f2f2 50 %, transparent 50 %)'
            } else {
              Styles.inputStyle.backgroundColor = 'black'
              Styles.inputStyle.background = 'radial - gradient(circle at center, black 50 %, transparent 50 %)'
            }
      */
    }

    // watchCheckValue.value = false 24/Ags/2026
  },
  { deep: false }
);

////////////////////////////////////////
// ControlSource
///////////////////////////////////////
watch(
  () => props.prop.ControlSource, //props.prop.ControlSource,
  (new_val: any, old_val: any) => {

    if (focusIn.value == 1) // Si tiene el foco deshabilita el watch
      return
    //  console.log('EditText Watch ControlSource Name=', This.prop.Name, 'new_val =', new_val, 'old_val =', old_val)

    if (new_val != old_val)
      emitValue(true)
  },
  { deep: true }
);

////////////////////////////////////////
// Registro
// Nota: Lee de la base de datos local segun el valor de Registro
//       Se utiliza para el manejo de grid
///////////////////////////////////////
watch(
  () => This.Recno, //props.Registro,
  async (new_val) => {

    if (focusIn.value == 1) // Si tiene el foco deshabilita el watch
      return

    await emitValue(true)
    //29/Oct/2025 -- Se quita, daba problema en el grid

    This.recnoChange()
  },
  { deep: true }
);

////////////////////////////////////////
// Hacer el set focus 
///////////////////////////////////////
watch(
  () => This.prop.Focus, //props.prop.Focus,
  (new_val: any, old_val: any) => {

    if (new_val == false) {
      return
    }
    select()
  },
  { deep: false }
)

////////////////////////////////////////
// Si se cambia This.prop.Value desde afuera del componente 
///////////////////////////////////////
watch(
  () => This.prop.Value,
  async (new_val: any, old_val: any) => {

    //if (This.prop.Name == 'cod_non')
    //   console.log('1.0) watch This.prop.Value editText Name=', This.prop.Name, 'new_val=', new_val, focusIn.value)

    //if (focusIn.value == 1) || sw_emitValue) {// Si tiene el foco deshabilita el watch 19/Feb/2026
    /*
        if (1 == 0 && focusIn.value == 1) {// Si tiene el foco deshabilita el watch
          //sw_emitValue = false 19/Feb/2026
          return
        }
    */
    //if (This.prop.Name == 'cod_non')
    // console.log('2) watch This.prop.Value editText Name=', This.prop.Name, 'new_val=', new_val)

    if (watchPropValue) { // Si se cambio desde el emitValue se ignora
      return
    }

    const Type = propType.value
    //console.log('>>> EditText Watch This.prop.Value Name=', This.prop.Name, 'This.prop.Value=', This.prop.Value, 'TYPE=', Type)

    if (new_val === undefined || new_val === null) {
      switch (Type) {
        case 'number':
          new_val = 0
          break;
        case 'checkbox':
          new_val = 0
          checkValue.value = false
          break;
        case 'date':
          new_val = '1900-01-01' //T00:00:00'
          break;
        case 'datetime':
          new_val = '1900-01-01T00:00:00'
          break;
        default:
          new_val = ''
      }

    }

    //  console.log('3) EditText Watch Value Name=', This.prop.Name, 'this.Value=', This.prop.Value, 'Value=', Value.value)

    if (Type == 'number') {
      //     console.log('=======1) watch name=', This.prop.Name, 'prop.Value', This.prop.Value)
      Value.value = This.prop.Value
      if (maskInstance.value && new_val !== maskInstance.value.typedValue) {
        maskInstance.value.typedValue = new_val ?? 0;
      }
      // await onInput(This.prop.Value.toString())
      // console.log('========2) watch name=', This.prop.Name, 'formatedValue', maskInstance.value)
    }


    if (This.prop.Status == 'P') {// No se ha salido del componente

      ///////////  24/Marzo2025     Se cambia compara Value.value por new_val
      switch (Type) {
        case 'number':
          //       console.log('=======3) watch prop.Value', This.prop.Value)
          //  await onInput(This.prop.Value.toString())
          //     console.log('=======4) watch prop.Value', This.prop.Value, 'formatedValue', maskInstance.value)
          /* 27/May/2026
          currentValue.value[1] = +new_val //.toString().trim() // Captura
          currentValue.value[0] = numberFormat(+new_val, This.prop.Currency, This.prop.MaxLength, This.prop.Decimals)
          */
          //          emit("input:currentValue")   //, currentValue.value[0]); // actualiza el valor Value en el componente padre
          break;
        case 'checkbox':
          const check = new_val == 0 ? false : true

          if (checkValue.value != check) {
            checkValue.value = check
            //console.log('2) >>> EditText Watch This.prop.Value checkbox Name=', This.prop.Name, 'new_val=', new_val, 'checkValue.value=', checkValue.value)

            //            emit("update:checkValue", checkValue)
          }

          break;

        case 'json':
          compJson.value = []
          if (new_val.trim().length > 5) {
            try {
              currentJson.value = JSON.parse(new_val)
            } catch (error) {
              await MessageBox('Error Invalid Json  :' + new_val, 'Error')
              currentJson.value = []
            }
          }

          for (const comp in currentJson.value)
            compJson.value.push(currentJson.value[comp])

          break;

        case 'date':
          if (new_val == '')
            new_val = '1900-01-01'
          if (new_val.length > 10)
            new_val = new_val.slice(0, 10) //+ 'T00:00:00'
          displayDate.value = new Date(new_val).toDateString()
          // console.log('2) >>> EditText Watch This.prop.Value date Name=', This.prop.Name, 'new_val=', new_val, 'displayDate.value=', displayDate.value)
          currentDate.value = await stringToDate(new_val)

          break;

        case 'datetime':
          if (new_val == '')
            new_val = '1900-01-01T00:00:00'

          new_val = new_val.slice(0, 16)

          displayDate.value = new Date(new_val)
          currentDate.value = await stringToTime(new_val)
          break;

      }

    }

    // 19/Ene/2026 se pruebacambia a asignaValue 
    // await asignaValue(new_val)
    // console.log('2) watch emit Value comboBox onChangeValue Name=', props.prop.Name, 'Value=', This.prop.Value)
    watchPropValue = true
    await emitValue(false, true, new_val)  // This.prop.Valid) //se puso await
    watchPropValue = false

    if (This.prop.Valid && This.onChangeValue) {
      // console.log('2) watch emit Value comboBox onChangeValue Name=', props.prop.Name, 'Value=', This.prop.Value)
      if (This.onChangeValue) {
        await This.onChangeValue(ref(Styles))
      }
    }
    //console.log('--------Fin 2) EditText Watch This.prop.Value Name=', This.prop.Name, 'Value=', This.prop.Value, Value.value, 'Status=', This.prop.Status)
    // }
  },
  { deep: true }
);

////////////////////////////////////////////////////////////////////
// change This.prop.Type
/////////////////////////////////////////////////////////////////
watch(
  () => This.prop.Type, //props.prop.Value, //Value.value,
  async (new_val: boolean) => {

    if (Value.value !== This.prop.Value) {
      Value.value = This.prop.Value
    }

    styleAssing()
  },
  { deep: false }
);

////////////////////////////////////////////////////////////////////
// change This.prop.Valid   
// Change background color of input whene not Valid
/////////////////////////////////////////////////////////////////
watch(
  () => This.prop.Valid, //props.prop.Value, //Value.value,
  async (new_val: boolean, old_val: boolean) => {
    ValidStyle()
  },
  { deep: false }
);

////////////////////////////////////////////////////////////////////
// change This.prop.ReadOnly
// Change background color of input whene ReadOnly
/////////////////////////////////////////////////////////////////
watch(
  () => This.prop.ReadOnly, //props.prop.Value, //Value.value,
  async (new_val: boolean, old_val: boolean) => {

    ValidStyle(true) //

  },
  { deep: false }
);

/** 
 Checa los cambio de estuatus de todos los componentes
 y si alguno esta en modo edicion, no permite que este componente tome el foco.
 Si el watch se dispara pero no es el componente que tomo el foco, no hace nada
*/

watch(
  () => This.Parent.estatus,
  async () => {
    if (firstFocus == false)
      return
    //16/Feb/2026  Si ya habia tenido el foco

    console.log('EditText watch Form.estatus Name', This.prop.Name)
    if (await ChecaStatus()) {

      This.prop.Focus = true
      //onFocus() // Continua tomando el foco
    }
  }, { deep: true }
);

/**
 @Description: Checa Status si los demas componentes no estan en proceso
*/

const ChecaStatus = async () => {
  await Delay(100)
  if (!This.Parent || !This.Parent.estatus || This.Parent.estatus.length == 0) {
    return true
  }
  // Si esta en un contenedor grid
  /*  if (This.Parent && This.Parent.prop.BaseClass == "grid") {
  
      for (const comp in This.Parent.estatus) {
        if (comp != This.prop.Name && This.Parent.estatus[comp] != 'A') {
          console.warn(This.prop.Name, '1) Grid checa Estatus Componente en proceso=', comp, 'Estatus=', This.Parent.estatus)
          return false
        }
  
      }
      return true
    }
  */
  // Si es componente de un form

  for (const comp in This.Parent.estatus) {
    if (comp != This.prop.Name && This.Parent.estatus[comp] != 'A') {
      console.warn(This.prop.Name, '1) Form Checa Estatus Componente en proceso=', comp, 'Estatus=', This.Parent.estatus)
      return false
    }
  }

  return true
}

////////////////////////////////////////////////////////
// Cambia el estilo del input segun su validacion llamado por watchers
////////////////////////////////////////////////////////
const ValidStyle = (forReadOnly?: boolean) => {
  const estilo = This.inputStyle
  const invalid = This.invalidInputStyle

  if (!forReadOnly)
    ReadOnlyStyle()

  if (This.prop.ReadOnly) {
    return
  }
  const Type = propType.value
  if (Type != 'checkbox') {
    Styles.inputStyle.background = estilo.background
    Styles.inputStyle.opacity = estilo.opacity
  }
  if (This.prop.Valid) {
    // console.log('watch VALID This.prop.Valid Name=', props.prop.Name)
    if (Type != 'checkbox') {
      Styles.inputStyle.border = estilo.border
      Styles.inputStyle.background = estilo.background
    }
    if (This.Parent.Valid[This.refValid] && !This.Parent.Valid[This.refValid].value) // predemos el arreglo de validaciones para el watch
      This.Parent.Valid[This.refValid].value = true   // 

  } else {

    if (Type != 'checkbox') {
      Styles.inputStyle.border = invalid.border
      Styles.inputStyle.background = invalid.background
    }
    //   console.log('watch VALID This.prop.Valid Name=', props.prop.Name, 'Border', Styles.inputStyle.border)
    if (This.Parent.Valid[This.refValid] && This.Parent.Valid[This.refValid].value) //  This.Parent.prop.BaseClass == 'Form' predemos el arreglo de validaciones para el watch
      This.Parent.Valid[This.refValid].value = false
  }

}
////////////////////////////////////////////////////////
// Cambia el estilo del input segun si es de solo lectura
////////////////////////////////////////////////////////
const ReadOnlyStyle = () => {
  const Type = propType.value
  if (This.prop.ReadOnly) {
    //      Styles.inputStyle = { ...This.readOnlyInputStyle }
    if (Type != 'checkbox') {
      Styles.inputStyle.background = readOnlyInputStyle.background
      Styles.inputStyle.opacity = readOnlyInputStyle.opacity
    }
    displayError.value = false // Apagamos mensaje de error
    containerStyle.pointerEvents = 'none'
    containerStyle.opacity = '0.7'

  }
  else {
    //Styles.inputStyle = { ...This.inputStyle }
    if (Type != 'checkbox') {
      Styles.inputStyle.background = This.inputStyle.background
      Styles.inputStyle.opacity = This.inputStyle.opacity
    }
    containerStyle.pointerEvents = 'auto'
    containerStyle.opacity = '1'

    //ValidStyle(true)
  }
}

const onMaska = (event: CustomEvent<MaskaDetail>) => {
  /* console.log('onMaska=',
     {
     masked: event.detail.masked,
      unmasked: event.detail.unmasked,
      completed: event.detail.completed
     }
   )*/
}

const styleAssing = async () => {

  const Type = propType.value

  if (Type == 'date') {
    Styles.inputStyle.width = '120px'
    Styles.inputStyle.height = '18px'
    Styles.inputStyle.maxHeight = '20px'
  }
  if (Type == 'datetime-local') {
    Styles.inputStyle.width = '170px'
    Styles.inputStyle.height = '18px'
    Styles.inputStyle.maxHeight = '20px'
  }

  if (Type == 'json') {
    Styles.style.borderWidth = '1px'
    // Styles.style.borderStyle = 'solid'
    Styles.style.height = 'auto'
    // Styles.style.borderRadius = '4px'
    Styles.style.color = 'black'
  }

  if (Type == 'textarea' || Type == 'text') {
    //  console.log('2) EditText Name=', This.prop.Name, 'Styles.inputStyle.width =', Styles.inputStyle.width)
    if (Styles.inputStyle.width == 'auto')
      Styles.inputStyle.width = '100%'
    Styles.inputStyle.textAlign = 'left'
  }

  if (Type == 'number')
    Styles.inputStyle.textAlign = 'right'

  if (Type == 'checkbox') {

    Styles.inputStyle.width = '13px'
    Styles.inputStyle.borderRadius = '50%';  // No quitar esto porque quita el circulo
  }

}

const middleClick = () => {
  console.log('middleClick')
  if (This.Form && This.Form.translateContainer)
    This.Form.translateContainer.open(ref(This))
}

/**
 * Handler for right click event on the component
 *
 * @param {MouseEvent} event - the event
 */
/*
const handler = (event) => {
  if (event.which === 1) {
    //if (This.Form)
    //  This.Form.translateContainer.open(ref(This))
 
  }
  event.preventDefault();
}
 
*/
/////////////////////////////////////////
// Metodo init 
/////////////////////////////////////////

onMounted(async (e) => {
  focusIn.value = 0
  if (This.onMounted)
    await This.onMounted()

  thisElement = document.getElementById(Id) // Obtiene el id de este componente en el DOM

  styleAssing()
  console.log('0) editText Name=', This.prop.Name, 'Value=', props.prop.Value, This.prop.Value)

  if (propType.value == 'number') {

    if (typeof This.prop.Value === 'string') {
      This.prop.Value = +This.prop.Value

    }
    // onInput(This.prop.Value.toString())
    console.log('FormatValue', maskInstance.value, 'OriginalValue', This.prop.Value, This.prop.Min, This.prop.Max)
    /* 27/May/2026
        currentValue.value[1] = +This.prop.Value
        currentValue.value[0] = numberFormat(+This.prop.Value, This.prop.Currency, This.prop.MaxLength, This.prop.Decimals)
    */
  }

  /*
  if (propType.value == 'text' || propType.value == 'number' || propType.value == 'checkbox')
    Styles.inputStyle.maxHeight = Styles.style.fontSize
  */

  if (propType.value == 'number')
    Styles.inputStyle.textAlign = 'right'

  if (propType.value.toLowerCase() == 'checkbox') {
    //console.log('checkbox Name=', This.prop.Name, 'This.prop.Value=', This.prop.Value, 'checkValue=', checkValue.value)
    let check = This.prop.Value == 0 ? false : true
    if (checkValue.value != check) {
      checkValue.value = check
      // console.log('emitValue editText checkbox Name', props.prop.Name, 'Value=', Value.value, 'checkValue=', checkValue.value)
      emit("update:checkValue", checkValue)
    }

  }

  if (propType.value == 'textarea')
    Styles.captionStyle.alignContent = 'flex-start'

  if (!This.prop.Visible)
    Styles.style.height = '0%'

  /*
if (!This.prop.RefValue == null)
  Value.value = This.prop.RefValue.value
*/

  await emitValue(true)

  // 5/Oct/2026  This.Recno = props.Registro

  if (typeof Value.value == 'number')
    oldVal = Value.value.toString()   // asignamos el valor viejo  
  else
    oldVal = Value.value   // asignamos el valor viejo

  This.afterMounted(props.Registro)

  // await This.recnoChange()
  This.prop.Status = 'A'

  // console.log('onMounted Name=', This.prop.Name, 'Valid=', This.prop.Valid)
  // si es el primer elemento a posicionarse
  if (props.prop.First || props.prop.Focus) {
    // This.prop.First = false
    select()
  }

  ValidStyle()

})

onBeforeMount(async () => {
  // console.log('2) editText onBeforeMount Name=', This.prop.Name)
  // if (This.init)
  //   await This.init()
})

onUnmounted(async () => {
  if (This.onUnmounted) await This.onUnmounted()
})



</script>
<style scoped>
.checkbox {
  text-align: center;
  appearance: none;
  height: 31px;
  width: 31px;
  padding: 6px;
  /* adjust this to control the space between border and background */
  margin-right: 12px;
  border: 3px solid #D6D6D6;
  border-radius: 50%;
  cursor: pointer;
  background-color: #f2f2f2;
  background-clip: content-box;
  box-sizing: border-box;
  background: radial-gradient(circle at center, #f2f2f2 50%, transparent 50%);

}

.checkbox:checked {
  background-color: black;
  background: radial-gradient(circle at center, black 50%, transparent 50%);
}
</style>
