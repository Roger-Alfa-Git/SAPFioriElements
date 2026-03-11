using {com.alfagroup as entities} from '../db//schema';


service AlfaGroup {
    entity ProductsSet as projection on entities.Products;
    @readonly
    entity VH_CurrenciesSet as projection on entities.VH_Currencies;
}