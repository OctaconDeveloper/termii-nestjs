import { Module, DynamicModule, Global, Provider, Type } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';
import { TermiiService } from './termii.service';
import { TERMII_MODULE_OPTIONS } from './constants/termii.constants';
import { TermiiModuleOptions } from './interfaces/termii.interfaces';

@Global()
@Module({
    imports: [HttpModule],
    providers: [TermiiService],
    exports: [TermiiService],
})
export class TermiiModule {
    /**
     * Register the module synchronously
     */
    static forRoot(options: TermiiModuleOptions): DynamicModule {
        return {
            module: TermiiModule,
            providers: [
                {
                    provide: TERMII_MODULE_OPTIONS,
                    useValue: options,
                },
                TermiiService,
            ],
            exports: [TermiiService],
        };
    }

    /**
     * Register the module asynchronously
     */
    static forRootAsync(options: {
        imports?: any[];
        useFactory: (...args: any[]) => Promise<TermiiModuleOptions> | TermiiModuleOptions;
        inject?: any[];
    }): DynamicModule {
        return {
            module: TermiiModule,
            imports: [...(options.imports || []), HttpModule],
            providers: [
                {
                    provide: TERMII_MODULE_OPTIONS,
                    useFactory: options.useFactory,
                    inject: options.inject || [],
                },
                TermiiService,
            ],
            exports: [TermiiService],
        };
    }
}
