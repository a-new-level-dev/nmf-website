/* ========================================================================== */
// ALL REQUIRED IMPORTS
/* ========================================================================== */
// Vue / Nuxt / Vitest
import { mountSuspended } from '@nuxt/test-utils/runtime';
import { type VueWrapper } from '@vue/test-utils';
// Packages
// Context / Stores / Routers
// Components / Classes / Controllers / Services
import App from '~/app.vue';
// Assets / Constants// Interfaces / Models / Types
// Utils / Decorators / Methods / Mocks
// TODO :: decide if I want to go with the below kind of testing setup
// TODO :: it's generally geared for apps that make use of Pinia
// TODO :: which is installed but not setup or being used yet
// import { getByTestId, renderWithState } from '../utils';
// Styles

/* ========================================================================== */
// HELPERS, INTERFACES, VARS & SETUP
/* ========================================================================== */
interface SetupProps {
   name?: string;
}

const setup = async (props: SetupProps = {}): Promise<VueWrapper> => {
   const { name = 'Bllr' } = props;
   console.log('🚀--BLLR?: TEMP NAME LOG ->', name); // TODO **[G]** :: 🚀--BLLR?: REMOVE ME!!!
   const options = {};
   return mountSuspended(App, options);
};

/* ========================================================================== */
// START OF ALL UNIT TESTS FOR THE `EXAMPLE TEST` FILE
/* ========================================================================== */
describe('Running unit tests for the `App` component:', () => {
   let wrapper: VueWrapper;

   beforeEach(async () => {
      wrapper = await setup();
   });

   describe('General:', () => {
      it('should render a Vue instance & match the snapshot', async () => {
         // ----------------------------- THEN ------------------------------
         expect(wrapper.html()).toMatchSnapshot();
      });
   });
});
