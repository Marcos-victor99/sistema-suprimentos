import { chromium } from 'playwright';

(async () => {
  console.log('🚀 Iniciando investigação detalhada com Playwright...');
  
  const browser = await chromium.launch({
    headless: false,
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
    slowMo: 100
  });
  
  const page = await browser.newPage();
  
  // Capturar logs do console
  const consoleMessages = [];
  page.on('console', msg => {
    const type = msg.type();
    const text = msg.text();
    const location = msg.location();
    consoleMessages.push({ type, text, location });
    console.log(`📋 Console [${type.toUpperCase()}]:`, text);
    if (location.url && location.lineNumber) {
      console.log(`   📍 ${location.url}:${location.lineNumber}`);
    }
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
      failure: request.failure()?.errorText || 'Unknown error',
      method: request.method()
    };
    networkFailures.push(failure);
    console.log('🌐 Network Failure:', `${failure.method} ${failure.url} - ${failure.failure}`);
  });
  
  // Capturar requests bem-sucedidos para debug
  const successfulRequests = [];
  page.on('response', response => {
    if (response.status() >= 200 && response.status() < 300) {
      successfulRequests.push({
        url: response.url(),
        status: response.status(),
        contentType: response.headers()['content-type']
      });
    }
  });
  
  try {
    console.log('🔍 Navegando para http://localhost:8080/...');
    
    // Navegar com timeout estendido
    await page.goto('http://localhost:8080/', { 
      waitUntil: 'domcontentloaded',
      timeout: 30000 
    });
    
    console.log('✅ Página carregada - aguardando renderização...');
    
    // Aguardar um pouco para renderização completa
    await page.waitForTimeout(5000);
    
    // Capturar screenshot inicial
    await page.screenshot({ 
      path: 'debug-initial.png',
      fullPage: true 
    });
    console.log('📸 Screenshot inicial capturado: debug-initial.png');
    
    // Verificar elemento root
    const rootAnalysis = await page.evaluate(() => {
      const root = document.getElementById('root');
      const loadingFallback = document.getElementById('loading-fallback');
      
      return {
        root: {
          exists: !!root,
          innerHTML: root ? root.innerHTML.slice(0, 1000) : null,
          children: root ? root.children.length : 0,
          classList: root ? Array.from(root.classList) : []
        },
        loadingFallback: {
          exists: !!loadingFallback,
          style: loadingFallback ? {
            display: window.getComputedStyle(loadingFallback).display,
            visibility: window.getComputedStyle(loadingFallback).visibility,
            opacity: window.getComputedStyle(loadingFallback).opacity
          } : null,
          classList: loadingFallback ? Array.from(loadingFallback.classList) : []
        },
        body: {
          classList: Array.from(document.body.classList),
          children: document.body.children.length
        },
        documentReady: document.readyState
      };
    });
    
    console.log('🔍 Root element analysis:');
    console.log(JSON.stringify(rootAnalysis, null, 2));
    
    // Verificar se há elementos visíveis
    const visibilityAnalysis = await page.evaluate(() => {
      const elements = document.querySelectorAll('*');
      let visibleCount = 0;
      let hiddenCount = 0;
      let totalHeight = 0;
      
      Array.from(elements).forEach(el => {
        const style = window.getComputedStyle(el);
        const rect = el.getBoundingClientRect();
        
        if (style.display !== 'none' && 
            style.visibility !== 'hidden' && 
            style.opacity !== '0' &&
            rect.height > 0 &&
            rect.width > 0) {
          visibleCount++;
          totalHeight += rect.height;
        } else {
          hiddenCount++;
        }
      });
      
      // Verificar erros específicos no React
      const reactErrors = [];
      if (window.__REACT_DEVTOOLS_GLOBAL_HOOK__) {
        // Tentar detectar erros do React
        try {
          const fiber = document.getElementById('root')?._reactInternalFiber || 
                        document.getElementById('root')?._reactInternals;
          if (!fiber) {
            reactErrors.push('React fiber não encontrado no elemento root');
          }
        } catch (e) {
          reactErrors.push('Erro ao acessar React internals: ' + e.message);
        }
      } else {
        reactErrors.push('React DevTools hook não encontrado');
      }
      
      return {
        visibleElements: visibleCount,
        hiddenElements: hiddenCount,
        totalElements: elements.length,
        totalVisibleHeight: totalHeight,
        bodyHeight: document.body.scrollHeight,
        viewport: {
          width: window.innerWidth,
          height: window.innerHeight
        },
        reactErrors
      };
    });
    
    console.log('👁️ Visibility analysis:');
    console.log(JSON.stringify(visibilityAnalysis, null, 2));
    
    // Tentar aguardar React carregar
    try {
      console.log('⏳ Aguardando React renderizar...');
      await page.waitForFunction(() => {
        const root = document.getElementById('root');
        return root && root.children.length > 0;
      }, { timeout: 10000 });
      
      console.log('✅ React renderizado!');
      
      // Capturar screenshot após React carregar
      await page.screenshot({ 
        path: 'debug-react-loaded.png',
        fullPage: true 
      });
      console.log('📸 Screenshot pós-React capturado: debug-react-loaded.png');
      
    } catch (waitError) {
      console.log('⚠️ Timeout aguardando React:', waitError.message);
      
      // Capturar screenshot do problema
      await page.screenshot({ 
        path: 'debug-timeout.png',
        fullPage: true 
      });
      console.log('📸 Screenshot do timeout capturado: debug-timeout.png');
    }
    
    // Testar navegação para rota específica
    console.log('🔄 Testando navegação para /sobre...');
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
        hasContent: root ? root.innerHTML.length > 100 : false
      };
    });
    
    console.log('📄 Análise da página /sobre:');
    console.log(JSON.stringify(sobreAnalysis, null, 2));
    
  } catch (error) {
    console.log('❌ Erro durante investigação:', error.message);
  } finally {
    // Relatório final
    console.log('\n📊 RELATÓRIO FINAL DA INVESTIGAÇÃO:');
    console.log('=====================================');
    console.log(`📋 Console messages: ${consoleMessages.length}`);
    console.log(`❌ JavaScript errors: ${jsErrors.length}`);
    console.log(`🌐 Network failures: ${networkFailures.length}`);
    console.log(`✅ Successful requests: ${successfulRequests.length}`);
    
    if (jsErrors.length > 0) {
      console.log('\n❌ ERROS JAVASCRIPT ENCONTRADOS:');
      jsErrors.forEach((error, i) => {
        console.log(`${i + 1}. ${error}`);
      });
    }
    
    if (networkFailures.length > 0) {
      console.log('\n🌐 FALHAS DE NETWORK:');
      networkFailures.forEach((failure, i) => {
        console.log(`${i + 1}. ${failure.method} ${failure.url} - ${failure.failure}`);
      });
    }
    
    console.log('\n📋 PRINCIPAIS CONSOLE MESSAGES:');
    consoleMessages.slice(0, 10).forEach((msg, i) => {
      console.log(`${i + 1}. [${msg.type.toUpperCase()}] ${msg.text}`);
    });
    
    console.log('\n✅ REQUESTS BEM-SUCEDIDOS (primeiros 10):');
    successfulRequests.slice(0, 10).forEach((req, i) => {
      console.log(`${i + 1}. ${req.status} ${req.url} (${req.contentType || 'N/A'})`);
    });
    
    await browser.close();
    console.log('\n🏁 Investigação concluída - verifique os screenshots gerados');
  }
})().catch(console.error);