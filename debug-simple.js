import { chromium } from 'playwright';

(async () => {
  console.log('🚀 Iniciando investigação simples com Playwright (headless)...');
  
  const browser = await chromium.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-dev-shm-usage']
  });
  
  const page = await browser.newPage();
  
  // Capturar logs do console
  const consoleMessages = [];
  page.on('console', msg => {
    const type = msg.type();
    const text = msg.text();
    consoleMessages.push({ type, text });
    console.log(`📋 Console [${type.toUpperCase()}]:`, text);
  });
  
  // Capturar erros JavaScript
  const jsErrors = [];
  page.on('pageerror', error => {
    jsErrors.push(error.toString());
    console.log('❌ JS Error:', error.toString());
  });
  
  // Capturar falhas de network
  const networkFailures = [];
  page.on('requestfailed', request => {
    const failure = {
      url: request.url(),
      failure: request.failure()?.errorText || 'Unknown error'
    };
    networkFailures.push(failure);
    console.log('🌐 Network Failure:', `${failure.url} - ${failure.failure}`);
  });
  
  try {
    console.log('🔍 Navegando para http://localhost:8080/...');
    
    await page.goto('http://localhost:8080/', { 
      waitUntil: 'domcontentloaded',
      timeout: 30000 
    });
    
    console.log('✅ Página carregada - aguardando renderização...');
    
    // Aguardar um pouco para renderização
    await page.waitForTimeout(5000);
    
    // Analisar estrutura da página
    const pageAnalysis = await page.evaluate(() => {
      const root = document.getElementById('root');
      const loadingFallback = document.getElementById('loading-fallback');
      
      // Capturar erros globais
      const globalErrors = window.__errors || [];
      
      // Verificar React
      const hasReact = !!(window.React || window.__REACT_DEVTOOLS_GLOBAL_HOOK__);
      
      return {
        url: window.location.href,
        title: document.title,
        readyState: document.readyState,
        root: {
          exists: !!root,
          innerHTML: root ? root.innerHTML.slice(0, 500) : null,
          childrenCount: root ? root.children.length : 0,
        },
        loadingFallback: {
          exists: !!loadingFallback,
          visible: loadingFallback ? !loadingFallback.classList.contains('hidden') && 
                    window.getComputedStyle(loadingFallback).display !== 'none' : false,
          display: loadingFallback ? window.getComputedStyle(loadingFallback).display : null
        },
        bodyChildren: document.body.children.length,
        scripts: Array.from(document.scripts).map(s => s.src || s.textContent?.slice(0, 100)),
        hasReact,
        globalErrors
      };
    });
    
    console.log('🔍 Análise da página:');
    console.log(JSON.stringify(pageAnalysis, null, 2));
    
    // Tentar aguardar React renderizar
    try {
      console.log('⏳ Aguardando React renderizar (timeout 10s)...');
      await page.waitForFunction(() => {
        const root = document.getElementById('root');
        return root && root.children.length > 0;
      }, { timeout: 10000 });
      
      console.log('✅ React renderizado com sucesso!');
      
      // Nova análise após React renderizar
      const postReactAnalysis = await page.evaluate(() => {
        const root = document.getElementById('root');
        return {
          rootChildren: root ? root.children.length : 0,
          rootHTML: root ? root.innerHTML.slice(0, 1000) : null,
          visibleElements: Array.from(document.querySelectorAll('*')).filter(el => {
            const style = window.getComputedStyle(el);
            const rect = el.getBoundingClientRect();
            return style.display !== 'none' && 
                   style.visibility !== 'hidden' && 
                   rect.width > 0 && 
                   rect.height > 0;
          }).length
        };
      });
      
      console.log('✅ Análise pós-React:');
      console.log(JSON.stringify(postReactAnalysis, null, 2));
      
    } catch (waitError) {
      console.log('⚠️ Timeout aguardando React - aplicação não renderizou');
      console.log('Erro:', waitError.message);
      
      // Análise detalhada do problema
      const errorAnalysis = await page.evaluate(() => {
        // Verificar scripts carregados
        const scripts = Array.from(document.scripts);
        const failedScripts = scripts.filter(script => {
          // Scripts com src que falharam
          return script.src && !script.src.startsWith('data:') && script.onerror;
        });
        
        // Verificar erros no console global
        const errors = [];
        const originalConsoleError = console.error;
        
        return {
          totalScripts: scripts.length,
          failedScripts: failedScripts.length,
          scriptsWithSrc: scripts.filter(s => s.src).map(s => s.src),
          inlineScripts: scripts.filter(s => !s.src).length,
          hasViteClient: !!scripts.find(s => s.src && s.src.includes('/@vite/client')),
          hasMainScript: !!scripts.find(s => s.src && s.src.includes('/src/main.tsx'))
        };
      });
      
      console.log('🔍 Análise de erro:');
      console.log(JSON.stringify(errorAnalysis, null, 2));
    }
    
    // Testar uma rota específica
    console.log('🔄 Testando rota /sobre...');
    try {
      await page.goto('http://localhost:8080/sobre', { 
        waitUntil: 'domcontentloaded',
        timeout: 10000 
      });
      
      await page.waitForTimeout(2000);
      
      const sobreAnalysis = await page.evaluate(() => {
        const root = document.getElementById('root');
        return {
          url: window.location.href,
          title: document.title,
          rootChildren: root ? root.children.length : 0,
          hasContent: root && root.innerHTML.length > 100
        };
      });
      
      console.log('📄 Análise da rota /sobre:');
      console.log(JSON.stringify(sobreAnalysis, null, 2));
      
    } catch (routeError) {
      console.log('❌ Erro ao testar rota /sobre:', routeError.message);
    }
    
  } catch (error) {
    console.log('❌ Erro durante investigação:', error.message);
  } finally {
    console.log('\n📊 RELATÓRIO FINAL:');
    console.log('==================');
    console.log(`📋 Console messages: ${consoleMessages.length}`);
    console.log(`❌ JavaScript errors: ${jsErrors.length}`);
    console.log(`🌐 Network failures: ${networkFailures.length}`);
    
    if (jsErrors.length > 0) {
      console.log('\n❌ ERROS JAVASCRIPT:');
      jsErrors.forEach((error, i) => {
        console.log(`${i + 1}. ${error}`);
      });
    }
    
    if (networkFailures.length > 0) {
      console.log('\n🌐 FALHAS DE NETWORK:');
      networkFailures.forEach((failure, i) => {
        console.log(`${i + 1}. ${failure.url} - ${failure.failure}`);
      });
    }
    
    if (consoleMessages.length > 0) {
      console.log('\n📋 CONSOLE MESSAGES (últimas 20):');
      consoleMessages.slice(-20).forEach((msg, i) => {
        console.log(`${i + 1}. [${msg.type.toUpperCase()}] ${msg.text}`);
      });
    }
    
    await browser.close();
    console.log('\n🏁 Investigação concluída');
  }
})().catch(console.error);