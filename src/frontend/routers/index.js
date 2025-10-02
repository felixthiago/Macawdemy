import { createNativeStackNavigator } from "@react-navigation/native-stack";
import Inicial from "../pages/welcome.js";
import Login from "../pages/auth/login.js";
import Cadastro from "../pages/auth/cadastrar.js";
import Usuarios from "../Usuarios/index.js";
import Principal from "../pages/home/principal.js";
import Perfil from "../pages/home/perfilUsuario.js";
import TelaTeste from "../Testes_de_componentes/index.js";
import EsqueciSenha from "../pages/auth/esqueciSenha.js";
import CodigoVerificacao from "../pages/auth/codigoVerificacao.js";
import Linguagens from "../pages/materias/linguagens.js";
import Ranking from "../pages/navigation/ranking.js";
import TelaPDF from "../pages/materias/LeitorPDF/TelaPDF.js";
import Matematica from "../pages/materias/matematica.js";
import CienciasNatureza from "../pages/materias/natureza.js";
import CienciasHumanas from "../pages/materias/humanas.js";

const Stack = createNativeStackNavigator();

export default function Routes() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Inicial"
        component={Inicial}
        options={{ headerShown: false }}
      />

      <Stack.Screen
        name="Login"
        component={Login}
        options={{ headerShown: false }}
      />

      <Stack.Screen
        name="Cadastro"
        component={Cadastro}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Usuarios"
        component={Usuarios}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Principal"
        component={Principal}
        options={{ headerShown: false }}
      />

      <Stack.Screen
        name="Perfil"
        component={Perfil}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="TelaTeste"
        component={TelaTeste}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="EsqueciSenha"
        component={EsqueciSenha}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="CodigoVerificacao"
        component={CodigoVerificacao}
        options={{ headerShown: false }}
      />

      <Stack.Screen
        name="Linguagens"
        component={Linguagens}
        options={{ headerShown: false }}
      />

      <Stack.Screen
        name="Ranking"
        component={Ranking}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
}
